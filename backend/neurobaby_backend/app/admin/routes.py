from collections import Counter

from fastapi import APIRouter, Depends

from app.auth.dependencies import require_roles
from app.core.responses import success_response
from app.database import get_supabase

router = APIRouter(prefix="/admin", tags=["Admin"])


def _dashboard_stats() -> dict:
    appointments = get_supabase().table("appointments").select("status").execute().data or []
    statuses = Counter(row["status"] for row in appointments)
    active_services = get_supabase().table("services").select("id").eq("is_active", True).execute().data or []
    active_specialists = get_supabase().table("specialists").select("id").eq("is_active", True).execute().data or []
    return {
        "total_appointments": len(appointments),
        "pending_appointments": statuses.get("pending", 0),
        "confirmed_appointments": statuses.get("confirmed", 0),
        "cancelled_appointments": statuses.get("cancelled", 0),
        "completed_appointments": statuses.get("completed", 0),
        "active_services": len(active_services),
        "active_specialists": len(active_specialists),
    }


@router.get("/dashboard", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def dashboard() -> dict:
    return success_response(_dashboard_stats(), "Dashboard retrieved")


@router.get("/stats", dependencies=[Depends(require_roles("admin", "receptionist", "specialist"))])
def stats() -> dict:
    return success_response(_dashboard_stats(), "Stats retrieved")

