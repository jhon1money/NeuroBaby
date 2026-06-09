from datetime import date, time
from uuid import UUID

from postgrest.exceptions import APIError

from app.availability.schemas import AvailabilityCreate, AvailabilityUpdate, BlockedDateCreate
from app.core.exceptions import ConflictError, NotFoundError
from app.core.utils import add_minutes, combine_local, now_in_app_tz, ranges_overlap, slot_step_minutes, time_to_minutes
from app.database import get_supabase
from app.services.service import get_service
from app.specialists.service import get_specialist

BUSY_APPOINTMENT_STATUSES = ["pending", "confirmed", "rescheduled"]


def _as_time(value: time | str) -> time:
    if isinstance(value, time):
        return value
    parts = value.split(":")
    return time(hour=int(parts[0]), minute=int(parts[1]))


def _json_payload(payload: dict) -> dict:
    clean: dict = {}
    for key, value in payload.items():
        if value is None:
            continue
        if isinstance(value, UUID):
            clean[key] = str(value)
            continue
        if hasattr(value, "isoformat"):
            clean[key] = value.isoformat()
        else:
            clean[key] = value
    return clean


def _ensure_specialist_offers_service(specialist_id: UUID, service_id: UUID) -> tuple[dict, dict]:
    specialist = get_specialist(specialist_id, require_active=True)
    service = get_service(service_id, require_active=True)
    if str(service_id) not in [str(item) for item in specialist.get("service_ids", [])]:
        raise ConflictError("Specialist does not offer this service", "SPECIALIST_SERVICE_MISMATCH")
    return specialist, service


def list_availability(specialist_id: UUID) -> list[dict]:
    get_specialist(specialist_id)
    return (
        get_supabase()
        .table("specialist_availability")
        .select("*")
        .eq("specialist_id", str(specialist_id))
        .order("day_of_week")
        .order("start_time")
        .execute()
        .data
        or []
    )


def get_availability_rule(rule_id: UUID) -> dict:
    try:
        response = (
            get_supabase()
            .table("specialist_availability")
            .select("*")
            .eq("id", str(rule_id))
            .single()
            .execute()
        )
    except APIError as exc:
        raise NotFoundError("Availability rule") from exc
    if not response.data:
        raise NotFoundError("Availability rule")
    return response.data


def create_availability(payload: AvailabilityCreate) -> dict:
    get_specialist(payload.specialist_id, require_active=True)
    data = _json_payload(payload.model_dump())
    return get_supabase().table("specialist_availability").insert(data).execute().data[0]


def update_availability(rule_id: UUID, payload: AvailabilityUpdate) -> dict:
    existing = get_availability_rule(rule_id)
    data = _json_payload(payload.model_dump(exclude_unset=True))
    start_time = _as_time(data.get("start_time", existing["start_time"]))
    end_time = _as_time(data.get("end_time", existing["end_time"]))
    if start_time >= end_time:
        raise ConflictError("Availability start_time must be before end_time", "INVALID_TIME_RANGE")
    if not data:
        return existing
    return get_supabase().table("specialist_availability").update(data).eq("id", str(rule_id)).execute().data[0]


def delete_availability(rule_id: UUID) -> dict:
    existing = get_availability_rule(rule_id)
    get_supabase().table("specialist_availability").delete().eq("id", str(rule_id)).execute()
    return existing


def create_blocked_date(payload: BlockedDateCreate) -> dict:
    get_specialist(payload.specialist_id, require_active=True)
    data = _json_payload(payload.model_dump())
    return get_supabase().table("blocked_dates").insert(data).execute().data[0]


def list_blocked_dates(specialist_id: UUID) -> list[dict]:
    get_specialist(specialist_id)
    return (
        get_supabase()
        .table("blocked_dates")
        .select("*")
        .eq("specialist_id", str(specialist_id))
        .order("block_date")
        .execute()
        .data
        or []
    )


def delete_blocked_date(blocked_date_id: UUID) -> dict:
    try:
        response = get_supabase().table("blocked_dates").select("*").eq("id", str(blocked_date_id)).single().execute()
    except APIError as exc:
        raise NotFoundError("Blocked date") from exc
    existing = response.data
    if not existing:
        raise NotFoundError("Blocked date")
    get_supabase().table("blocked_dates").delete().eq("id", str(blocked_date_id)).execute()
    return existing


def _blocked_ranges(specialist_id: UUID, requested_date: date) -> tuple[bool, list[tuple[time, time]]]:
    rows = (
        get_supabase()
        .table("blocked_dates")
        .select("*")
        .eq("specialist_id", str(specialist_id))
        .eq("block_date", requested_date.isoformat())
        .execute()
        .data
        or []
    )
    if any(row.get("is_full_day") for row in rows):
        return True, []
    ranges: list[tuple[time, time]] = []
    for row in rows:
        if row.get("start_time") and row.get("end_time"):
            ranges.append((_as_time(row["start_time"]), _as_time(row["end_time"])))
    return False, ranges


def _busy_appointment_ranges(specialist_id: UUID, requested_date: date) -> list[tuple[time, time]]:
    rows = (
        get_supabase()
        .table("appointments")
        .select("start_time,end_time,status")
        .eq("specialist_id", str(specialist_id))
        .eq("appointment_date", requested_date.isoformat())
        .in_("status", BUSY_APPOINTMENT_STATUSES)
        .execute()
        .data
        or []
    )
    return [(_as_time(row["start_time"]), _as_time(row["end_time"])) for row in rows]


def calculate_available_slots(specialist_id: UUID, service_id: UUID, requested_date: date) -> dict:
    _, service = _ensure_specialist_offers_service(specialist_id, service_id)

    if requested_date < now_in_app_tz().date():
        return {
            "specialist_id": str(specialist_id),
            "service_id": str(service_id),
            "date": requested_date.isoformat(),
            "available_slots": [],
        }

    full_day_blocked, blocked_ranges = _blocked_ranges(specialist_id, requested_date)
    if full_day_blocked:
        return {
            "specialist_id": str(specialist_id),
            "service_id": str(service_id),
            "date": requested_date.isoformat(),
            "available_slots": [],
        }

    weekday = requested_date.weekday()
    windows = (
        get_supabase()
        .table("specialist_availability")
        .select("*")
        .eq("specialist_id", str(specialist_id))
        .eq("day_of_week", weekday)
        .eq("is_active", True)
        .order("start_time")
        .execute()
        .data
        or []
    )

    duration = int(service["duration_minutes"])
    step = slot_step_minutes(duration)
    busy_ranges = _busy_appointment_ranges(specialist_id, requested_date)
    now_local = now_in_app_tz()
    slots: list[str] = []

    for window in windows:
        window_start = _as_time(window["start_time"])
        window_end = _as_time(window["end_time"])
        cursor_minutes = time_to_minutes(window_start)
        latest_start = time_to_minutes(window_end) - duration

        while cursor_minutes <= latest_start:
            slot_start = _as_time(f"{cursor_minutes // 60:02d}:{cursor_minutes % 60:02d}")
            slot_end = add_minutes(slot_start, duration)

            if combine_local(requested_date, slot_start) <= now_local:
                cursor_minutes += step
                continue

            conflicts = any(ranges_overlap(slot_start, slot_end, start, end) for start, end in busy_ranges)
            blocked = any(ranges_overlap(slot_start, slot_end, start, end) for start, end in blocked_ranges)
            if not conflicts and not blocked:
                slots.append(slot_start.strftime("%H:%M"))

            cursor_minutes += step

    return {
        "specialist_id": str(specialist_id),
        "service_id": str(service_id),
        "date": requested_date.isoformat(),
        "available_slots": slots,
    }


def assert_slot_available(specialist_id: UUID, service_id: UUID, requested_date: date, requested_time: time) -> None:
    slots = calculate_available_slots(specialist_id, service_id, requested_date)["available_slots"]
    if requested_time.strftime("%H:%M") not in slots:
        raise ConflictError("The selected time slot is no longer available", "SLOT_NOT_AVAILABLE")
