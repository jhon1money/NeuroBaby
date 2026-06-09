from collections import defaultdict, deque
from datetime import datetime, time
from uuid import UUID

from fastapi import Request
from postgrest.exceptions import APIError

from app.appointments.schemas import AppointmentCreate, AppointmentReschedule, AppointmentStatusUpdate
from app.availability.service import assert_slot_available
from app.config import get_settings
from app.core.exceptions import AppException, ConflictError, NotFoundError
from app.core.security import generate_public_code
from app.core.utils import add_minutes, combine_local, get_client_ip, get_user_agent, now_in_app_tz
from app.database import get_supabase
from app.emails.service import send_appointment_email
from app.services.service import get_service
from app.specialists.service import get_specialist

_rate_limit_store: dict[str, deque[datetime]] = defaultdict(deque)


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


def _rate_limit(request: Request) -> None:
    settings = get_settings()
    client_id = get_client_ip(request) or "anonymous"
    now = datetime.utcnow()
    window = _rate_limit_store[client_id]
    while window and (now - window[0]).total_seconds() > 3600:
        window.popleft()
    if len(window) >= settings.appointment_rate_limit_per_hour:
        raise AppException(
            "Too many appointment requests. Please try again later.",
            status_code=429,
            error_code="RATE_LIMITED",
        )
    window.append(now)


def _ensure_future(appointment_date, start_time: time) -> None:
    if combine_local(appointment_date, start_time) <= now_in_app_tz():
        raise AppException("Appointment date and time must be in the future", error_code="APPOINTMENT_NOT_FUTURE")


def _public_code() -> str:
    year = now_in_app_tz().year
    for _ in range(8):
        code = generate_public_code(year)
        rows = get_supabase().table("appointments").select("id").eq("public_code", code).limit(1).execute().data or []
        if not rows:
            return code
    raise ConflictError("Unable to generate unique appointment code", "PUBLIC_CODE_COLLISION")


def _appointment_with_names(row: dict) -> dict:
    service = get_service(UUID(row["service_id"]))
    specialist = get_specialist(UUID(row["specialist_id"]))
    row["service_name"] = service["name"]
    row["specialist_name"] = specialist["full_name"]
    return row


def _public_appointment_view(row: dict) -> dict:
    row = _appointment_with_names(row)
    return {
        "public_code": row["public_code"],
        "status": row["status"],
        "guardian_name": row["guardian_name"],
        "patient_name": row["patient_name"],
        "patient_age": row["patient_age"],
        "email": row["email"],
        "phone": row["phone"],
        "service": row["service_name"],
        "specialist": row["specialist_name"],
        "appointment_date": row["appointment_date"],
        "start_time": row["start_time"],
        "end_time": row["end_time"],
        "reason": row["reason"],
        "notes": row.get("notes"),
        "created_at": row.get("created_at"),
        "updated_at": row.get("updated_at"),
    }


def _creation_response(row: dict) -> dict:
    row = _appointment_with_names(row)
    return {
        "public_code": row["public_code"],
        "status": row["status"],
        "patient_name": row["patient_name"],
        "guardian_name": row["guardian_name"],
        "email": row["email"],
        "service": row["service_name"],
        "specialist": row["specialist_name"],
        "date": row["appointment_date"],
        "time": row["start_time"][:5],
    }


def _log_appointment(appointment_id: str, action: str, actor_type: str, actor_id: str | None = None, note: str | None = None) -> None:
    get_supabase().table("appointment_logs").insert(
        {
            "appointment_id": appointment_id,
            "action": action,
            "actor_type": actor_type,
            "actor_id": actor_id,
            "note": note,
        }
    ).execute()


def create_appointment(payload: AppointmentCreate, request: Request) -> dict:
    _rate_limit(request)
    service = get_service(payload.service_id, require_active=True)
    specialist = get_specialist(payload.specialist_id, require_active=True)

    if str(payload.service_id) not in [str(item) for item in specialist.get("service_ids", [])]:
        raise ConflictError("Specialist does not offer this service", "SPECIALIST_SERVICE_MISMATCH")

    _ensure_future(payload.appointment_date, payload.start_time)
    assert_slot_available(payload.specialist_id, payload.service_id, payload.appointment_date, payload.start_time)

    end_time = add_minutes(payload.start_time, int(service["duration_minutes"]))
    insert_payload = _json_payload(
        {
            **payload.model_dump(),
            "end_time": end_time,
            "status": "pending",
            "public_code": _public_code(),
            "ip_address": get_client_ip(request),
            "user_agent": get_user_agent(request),
        }
    )

    try:
        response = get_supabase().table("appointments").insert(insert_payload).execute()
    except APIError as exc:
        raise ConflictError("The selected time slot is no longer available", "SLOT_NOT_AVAILABLE") from exc

    appointment = response.data[0]
    _log_appointment(appointment["id"], "created", "patient", note="Appointment requested without patient account")
    email_payload = _appointment_with_names(dict(appointment))
    send_appointment_email("created", email_payload)
    return _creation_response(appointment)


def get_appointment_by_public_code(public_code: str) -> dict:
    try:
        response = get_supabase().table("appointments").select("*").eq("public_code", public_code).single().execute()
    except APIError as exc:
        raise NotFoundError("Appointment") from exc
    if not response.data:
        raise NotFoundError("Appointment")
    return _public_appointment_view(response.data)


def verify_appointment(email: str, code: str) -> dict:
    appointment = get_appointment_by_public_code(code)
    if appointment["email"].lower() != email.lower():
        raise NotFoundError("Appointment")
    return appointment


def get_admin_appointment(appointment_id: UUID) -> dict:
    try:
        response = get_supabase().table("appointments").select("*").eq("id", str(appointment_id)).single().execute()
    except APIError as exc:
        raise NotFoundError("Appointment") from exc
    if not response.data:
        raise NotFoundError("Appointment")
    return _appointment_with_names(response.data)


def list_admin_appointments(
    *,
    appointment_date: str | None = None,
    specialist_id: UUID | None = None,
    service_id: UUID | None = None,
    status: str | None = None,
) -> list[dict]:
    query = get_supabase().table("appointments").select("*").order("appointment_date").order("start_time")
    if appointment_date:
        query = query.eq("appointment_date", appointment_date)
    if specialist_id:
        query = query.eq("specialist_id", str(specialist_id))
    if service_id:
        query = query.eq("service_id", str(service_id))
    if status:
        query = query.eq("status", status)
    rows = query.execute().data or []
    return [_appointment_with_names(row) for row in rows]


def update_appointment_status(appointment_id: UUID, payload: AppointmentStatusUpdate, admin: dict) -> dict:
    appointment = get_admin_appointment(appointment_id)
    response = (
        get_supabase()
        .table("appointments")
        .update({"status": payload.status})
        .eq("id", str(appointment_id))
        .execute()
    )
    updated = _appointment_with_names(response.data[0])
    _log_appointment(str(appointment_id), f"status:{appointment['status']}->{payload.status}", "admin", admin.get("id"), payload.note)

    if payload.status in {"confirmed", "cancelled"}:
        send_appointment_email(payload.status, updated)
    return updated


def reschedule_appointment(appointment_id: UUID, payload: AppointmentReschedule, admin: dict) -> dict:
    appointment = get_admin_appointment(appointment_id)
    service = get_service(UUID(appointment["service_id"]), require_active=True)
    specialist_id = UUID(appointment["specialist_id"])
    service_id = UUID(appointment["service_id"])

    _ensure_future(payload.appointment_date, payload.start_time)
    assert_slot_available(specialist_id, service_id, payload.appointment_date, payload.start_time)
    end_time = add_minutes(payload.start_time, int(service["duration_minutes"]))
    data = _json_payload(
        {
            "appointment_date": payload.appointment_date,
            "start_time": payload.start_time,
            "end_time": end_time,
            "status": "rescheduled",
        }
    )
    response = get_supabase().table("appointments").update(data).eq("id", str(appointment_id)).execute()
    updated = _appointment_with_names(response.data[0])
    _log_appointment(str(appointment_id), "rescheduled", "admin", admin.get("id"), payload.note)
    send_appointment_email("rescheduled", updated)
    return updated


def delete_appointment(appointment_id: UUID, admin: dict) -> dict:
    appointment = get_admin_appointment(appointment_id)
    response = (
        get_supabase()
        .table("appointments")
        .update({"status": "cancelled"})
        .eq("id", str(appointment_id))
        .execute()
    )
    updated = _appointment_with_names(response.data[0])
    _log_appointment(str(appointment_id), "deleted_soft_cancelled", "admin", admin.get("id"), "Cancelled through DELETE endpoint")
    send_appointment_email("cancelled", updated)
    return appointment
