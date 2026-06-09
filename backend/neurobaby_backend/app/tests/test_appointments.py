from datetime import date, time
from types import SimpleNamespace
from uuid import UUID

import pytest

from app.appointments import service as appointment_service
from app.appointments.schemas import AppointmentCreate
from app.core.exceptions import ConflictError


def _payload() -> AppointmentCreate:
    return AppointmentCreate(
        guardian_name="Maria Perez",
        patient_name="Lucas Perez",
        patient_age=7,
        email="maria@example.com",
        phone="809-555-1212",
        service_id=UUID("11111111-1111-1111-1111-111111111111"),
        specialist_id=UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
        appointment_date=date(2099, 12, 10),
        start_time=time(9, 0),
        reason="Initial evaluation for behavior and learning concerns",
    )


def test_create_appointment_rejects_unavailable_slot(monkeypatch) -> None:
    payload = _payload()
    request = SimpleNamespace(headers={}, client=SimpleNamespace(host="127.0.0.1"))

    monkeypatch.setattr(appointment_service, "_rate_limit", lambda *_args: None)
    monkeypatch.setattr(appointment_service, "get_service", lambda *_args, **_kwargs: {"duration_minutes": 60, "name": "Psychology"})
    monkeypatch.setattr(
        appointment_service,
        "get_specialist",
        lambda *_args, **_kwargs: {
            "full_name": "Dr. Sarah Mitchell",
            "service_ids": [str(payload.service_id)],
        },
    )

    def unavailable(*_args):
        raise ConflictError("The selected time slot is no longer available", "SLOT_NOT_AVAILABLE")

    monkeypatch.setattr(appointment_service, "assert_slot_available", unavailable)

    with pytest.raises(ConflictError) as exc_info:
        appointment_service.create_appointment(payload, request)  # type: ignore[arg-type]

    assert exc_info.value.error_code == "SLOT_NOT_AVAILABLE"

