from uuid import UUID

from fastapi import APIRouter, Depends

from app.auth.dependencies import require_roles
from app.core.responses import success_response
from app.services.schemas import ServiceCreate, ServiceUpdate
from app.services.service import create_service, deactivate_service, get_service, list_services, update_service

router = APIRouter(tags=["Services"])


@router.get("/services")
def get_services() -> dict:
    return success_response(list_services(), "Services retrieved")


@router.get("/services/{service_id}")
def get_service_by_id(service_id: UUID) -> dict:
    return success_response(get_service(service_id, require_active=True), "Service retrieved")


@router.post("/admin/services", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_create_service(payload: ServiceCreate) -> dict:
    return success_response(create_service(payload), "Service created")


@router.put("/admin/services/{service_id}", dependencies=[Depends(require_roles("admin", "receptionist"))])
def admin_update_service(service_id: UUID, payload: ServiceUpdate) -> dict:
    return success_response(update_service(service_id, payload), "Service updated")


@router.delete("/admin/services/{service_id}", dependencies=[Depends(require_roles("admin"))])
def admin_delete_service(service_id: UUID) -> dict:
    return success_response(deactivate_service(service_id), "Service deactivated")

