from datetime import date, datetime, time, timedelta
from zoneinfo import ZoneInfo

from fastapi import Request

from app.config import get_settings


def app_tz() -> ZoneInfo:
    return ZoneInfo(get_settings().app_timezone)


def now_in_app_tz() -> datetime:
    return datetime.now(app_tz())


def combine_local(appointment_date: date, appointment_time: time) -> datetime:
    return datetime.combine(appointment_date, appointment_time, tzinfo=app_tz())


def time_to_minutes(value: time) -> int:
    return value.hour * 60 + value.minute


def minutes_to_time(minutes: int) -> time:
    hours, minute = divmod(minutes, 60)
    return time(hour=hours, minute=minute)


def add_minutes(value: time, minutes: int) -> time:
    return minutes_to_time(time_to_minutes(value) + minutes)


def ranges_overlap(start_a: time, end_a: time, start_b: time, end_b: time) -> bool:
    return time_to_minutes(start_a) < time_to_minutes(end_b) and time_to_minutes(start_b) < time_to_minutes(end_a)


def get_client_ip(request: Request) -> str | None:
    forwarded_for = request.headers.get("x-forwarded-for")
    if forwarded_for:
        return forwarded_for.split(",")[0].strip()
    if request.client:
        return request.client.host
    return None


def get_user_agent(request: Request) -> str | None:
    return request.headers.get("user-agent")


def slot_step_minutes(service_duration: int) -> int:
    settings = get_settings()
    if settings.slot_step_strategy == "fixed":
        return settings.fixed_slot_step_minutes
    return service_duration

