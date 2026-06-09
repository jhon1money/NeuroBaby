from decimal import Decimal
from uuid import UUID

from postgrest.exceptions import APIError

from app.core.exceptions import NotFoundError
from app.database import get_supabase
from app.services.schemas import ServiceCreate, ServiceUpdate


def _serialize(payload: dict) -> dict:
    return {
        key: float(value) if isinstance(value, Decimal) else value
        for key, value in payload.items()
        if value is not None
    }


def list_services(include_inactive: bool = False) -> list[dict]:
    query = get_supabase().table("services").select("*").order("name")
    if not include_inactive:
        query = query.eq("is_active", True)
    return query.execute().data or []


def get_service(service_id: UUID, *, require_active: bool = False) -> dict:
    try:
        query = get_supabase().table("services").select("*").eq("id", str(service_id))
        if require_active:
            query = query.eq("is_active", True)
        response = query.single().execute()
    except APIError as exc:
        raise NotFoundError("Service") from exc
    if not response.data:
        raise NotFoundError("Service")
    return response.data


def create_service(payload: ServiceCreate) -> dict:
    data = _serialize(payload.model_dump())
    return get_supabase().table("services").insert(data).execute().data[0]


def update_service(service_id: UUID, payload: ServiceUpdate) -> dict:
    get_service(service_id)
    data = _serialize(payload.model_dump(exclude_unset=True))
    if not data:
        return get_service(service_id)
    response = get_supabase().table("services").update(data).eq("id", str(service_id)).execute()
    return response.data[0]


def deactivate_service(service_id: UUID) -> dict:
    get_service(service_id)
    response = get_supabase().table("services").update({"is_active": False}).eq("id", str(service_id)).execute()
    return response.data[0]

