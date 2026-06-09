from datetime import date
from uuid import UUID

from fastapi import APIRouter, Depends, Query, Request

from app.appointments.schemas import AppointmentCreate, AppointmentReschedule, AppointmentStatusUpdate
from app.appointments.service import (
    create_appointment,
    delete_appointment,
    get_admin_appointment,
    get_appointment_by_public_code,
    list_admin_appointments,
    reschedule_appointment,
    update_appointment_status,
    verify_appointment,
)
from app.auth.dependencies import require_roles
from app.core.responses import success_response

router = APIRouter(tags=["Appointments"])


@router.post("/appointments")
def create_public_appointment(payload: AppointmentCreate, request: Request) -> dict:
    data = create_appointment(payload, request)
    return success_response(data, "Appointment created successfully")


@router.get("/appointments/verify")
def verify_public_appointment(email: str = Query(), code: str = Query()) -> dict:
    return success_response(verify_appointment(email, code), "Appointment verified")


@router.get("/appointments/{public_code}")
def get_public_appointment(public_code: str) -> dict:
    return success_response(get_appointment_by_public_code(public_code), "Appointment retrieved")


@router.get("/admin/appointments", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def admin_get_appointments(
    appointment_date: date | None = Query(default=None, alias="date"),
    specialist_id: UUID | None = None,
    service_id: UUID | None = None,
    status: str | None = None,
) -> dict:
    data = list_admin_appointments(
        appointment_date=appointment_date.isoformat() if appointment_date else None,
        specialist_id=specialist_id,
        service_id=service_id,
        status=status,
    )
    return success_response(data, "Appointments retrieved")


@router.get("/admin/appointments/{appointment_id}", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def admin_get_appointment(appointment_id: UUID) -> dict:
    return success_response(get_admin_appointment(appointment_id), "Appointment retrieved")


@router.put("/admin/appointments/{appointment_id}/status")
def admin_update_appointment_status(
    appointment_id: UUID,
    payload: AppointmentStatusUpdate,
    admin: dict = Depends(require_roles("admin", "receptionist", "specialist")),
) -> dict:
    return success_response(update_appointment_status(appointment_id, payload, admin), "Appointment status updated")


@router.put("/admin/appointments/{appointment_id}/reschedule")
def admin_reschedule_appointment(
    appointment_id: UUID,
    payload: AppointmentReschedule,
    admin: dict = Depends(require_roles("admin", "receptionist")),
) -> dict:
    return success_response(reschedule_appointment(appointment_id, payload, admin), "Appointment rescheduled")


@router.delete("/admin/appointments/{appointment_id}")
def admin_delete_appointment(
    appointment_id: UUID,
    admin: dict = Depends(require_roles("admin", "receptionist")),
) -> dict:
    return success_response(delete_appointment(appointment_id, admin), "Appointment cancelled")
