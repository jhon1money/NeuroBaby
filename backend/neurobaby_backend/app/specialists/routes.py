from uuid import UUID

from fastapi import APIRouter, Depends

from app.auth.dependencies import require_roles
from app.core.responses import success_response
from app.specialists.schemas import SpecialistCreate, SpecialistUpdate
from app.specialists.service import (
    create_specialist,
    deactivate_specialist,
    get_specialist,
    list_specialists,
    specialists_by_service,
    update_specialist,
)

router = APIRouter(tags=["Specialists"])


@router.get("/specialists")
def get_specialists() -> dict:
    return success_response(list_specialists(), "Specialists retrieved")


@router.get("/specialists/{specialist_id}")
def get_specialist_by_id(specialist_id: UUID) -> dict:
    return success_response(get_specialist(specialist_id, require_active=True), "Specialist retrieved")


@router.get("/specialists/by-service/{service_id}")
def get_specialists_by_service(service_id: UUID) -> dict:
    return success_response(specialists_by_service(service_id), "Specialists retrieved")


@router.post("/admin/specialists", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_create_specialist(payload: SpecialistCreate) -> dict:
    return success_response(create_specialist(payload), "Specialist created")


@router.put("/admin/specialists/{specialist_id}", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_update_specialist(specialist_id: UUID, payload: SpecialistUpdate) -> dict:
    return success_response(update_specialist(specialist_id, payload), "Specialist updated")


@router.delete("/admin/specialists/{specialist_id}", dependencies=[Depends(require_roles("admin"))])
def admin_delete_specialist(specialist_id: UUID) -> dict:
    return success_response(deactivate_specialist(specialist_id), "Specialist deactivated")

