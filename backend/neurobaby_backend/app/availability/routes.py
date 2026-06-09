from datetime import date
from uuid import UUID

from fastapi import APIRouter, Depends, Query

from app.auth.dependencies import require_roles
from app.availability.schemas import AvailabilityCreate, AvailabilityUpdate, BlockedDateCreate
from app.availability.service import (
    calculate_available_slots,
    create_availability,
    create_blocked_date,
    delete_availability,
    delete_blocked_date,
    list_availability,
    list_blocked_dates,
    update_availability,
)
from app.core.responses import success_response

router = APIRouter(tags=["Availability"])


@router.get("/availability/{specialist_id}")
def get_specialist_availability(specialist_id: UUID) -> dict:
    return success_response(list_availability(specialist_id), "Availability retrieved")


@router.get("/availability/{specialist_id}/slots")
def get_available_slots(
    specialist_id: UUID,
    requested_date: date = Query(alias="date"),
    service_id: UUID = Query(),
) -> dict:
    data = calculate_available_slots(specialist_id, service_id, requested_date)
    return success_response(data, "Available slots retrieved")


@router.post("/admin/availability", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_create_availability(payload: AvailabilityCreate) -> dict:
    return success_response(create_availability(payload), "Availability rule created")


@router.put("/admin/availability/{availability_id}", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_update_availability(availability_id: UUID, payload: AvailabilityUpdate) -> dict:
    return success_response(update_availability(availability_id, payload), "Availability rule updated")


@router.delete("/admin/availability/{availability_id}", dependencies=[Depends(require_roles("admin"))])
def admin_delete_availability(availability_id: UUID) -> dict:
    return success_response(delete_availability(availability_id), "Availability rule deleted")


@router.post("/admin/blocked-dates", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def admin_create_blocked_date(payload: BlockedDateCreate) -> dict:
    return success_response(create_blocked_date(payload), "Blocked date created")


@router.get("/admin/blocked-dates/{specialist_id}", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def admin_get_blocked_dates(specialist_id: UUID) -> dict:
    return success_response(list_blocked_dates(specialist_id), "Blocked dates retrieved")


@router.delete("/admin/blocked-dates/{blocked_date_id}", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def admin_delete_blocked_date(blocked_date_id: UUID) -> dict:
    return success_response(delete_blocked_date(blocked_date_id), "Blocked date deleted")

