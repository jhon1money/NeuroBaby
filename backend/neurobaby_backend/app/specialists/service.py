from uuid import UUID

from postgrest.exceptions import APIError

from app.core.exceptions import NotFoundError
from app.database import get_supabase
from app.services.service import get_service
from app.specialists.schemas import SpecialistCreate, SpecialistUpdate


def _service_ids_for_specialist(specialist_id: str) -> list[str]:
    rows = (
        get_supabase()
        .table("specialist_services")
        .select("service_id")
        .eq("specialist_id", specialist_id)
        .execute()
        .data
        or []
    )
    return [row["service_id"] for row in rows]


def _hydrate(row: dict) -> dict:
    row["service_ids"] = _service_ids_for_specialist(row["id"])
    return row


def list_specialists(include_inactive: bool = False) -> list[dict]:
    query = get_supabase().table("specialists").select("*").order("full_name")
    if not include_inactive:
        query = query.eq("is_active", True)
    rows = query.execute().data or []
    return [_hydrate(row) for row in rows]


def get_specialist(specialist_id: UUID, *, require_active: bool = False) -> dict:
    try:
        query = get_supabase().table("specialists").select("*").eq("id", str(specialist_id))
        if require_active:
            query = query.eq("is_active", True)
        response = query.single().execute()
    except APIError as exc:
        raise NotFoundError("Specialist") from exc
    if not response.data:
        raise NotFoundError("Specialist")
    return _hydrate(response.data)


def specialists_by_service(service_id: UUID) -> list[dict]:
    get_service(service_id, require_active=True)
    links = (
        get_supabase()
        .table("specialist_services")
        .select("specialist_id")
        .eq("service_id", str(service_id))
        .execute()
        .data
        or []
    )
    specialist_ids = [link["specialist_id"] for link in links]
    if not specialist_ids:
        return []
    rows = (
        get_supabase()
        .table("specialists")
        .select("*")
        .in_("id", specialist_ids)
        .eq("is_active", True)
        .order("full_name")
        .execute()
        .data
        or []
    )
    return [_hydrate(row) for row in rows]


def _replace_services(specialist_id: str, service_ids: list[UUID]) -> None:
    get_supabase().table("specialist_services").delete().eq("specialist_id", specialist_id).execute()
    if not service_ids:
        return

    rows = []
    for service_id in service_ids:
        get_service(service_id, require_active=True)
        rows.append({"specialist_id": specialist_id, "service_id": str(service_id)})
    get_supabase().table("specialist_services").insert(rows).execute()


def create_specialist(payload: SpecialistCreate) -> dict:
    data = payload.model_dump(exclude={"service_ids"})
    if data.get("photo_url") is not None:
        data["photo_url"] = str(data["photo_url"])
    response = get_supabase().table("specialists").insert(data).execute()
    specialist = response.data[0]
    _replace_services(specialist["id"], payload.service_ids)
    return get_specialist(UUID(specialist["id"]))


def update_specialist(specialist_id: UUID, payload: SpecialistUpdate) -> dict:
    get_specialist(specialist_id)
    data = payload.model_dump(exclude_unset=True, exclude={"service_ids"})
    if data.get("photo_url") is not None:
        data["photo_url"] = str(data["photo_url"])
    if data:
        get_supabase().table("specialists").update(data).eq("id", str(specialist_id)).execute()
    if payload.service_ids is not None:
        _replace_services(str(specialist_id), payload.service_ids)
    return get_specialist(specialist_id)


def deactivate_specialist(specialist_id: UUID) -> dict:
    get_specialist(specialist_id)
    get_supabase().table("specialists").update({"is_active": False}).eq("id", str(specialist_id)).execute()
    return get_specialist(specialist_id)

