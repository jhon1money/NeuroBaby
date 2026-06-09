from datetime import datetime

from postgrest.exceptions import APIError

from app.core.exceptions import UnauthorizedError
from app.core.security import create_access_token, verify_password
from app.database import get_supabase


def get_admin_by_id(admin_id: str) -> dict:
    try:
        response = (
            get_supabase()
            .table("admins")
            .select("*")
            .eq("id", admin_id)
            .single()
            .execute()
        )
    except APIError as exc:
        raise UnauthorizedError("Admin account not found") from exc

    admin = response.data
    if not admin or not admin.get("is_active"):
        raise UnauthorizedError("Admin account is inactive")
    return admin


def authenticate_admin(email: str, password: str) -> dict:
    try:
        response = (
            get_supabase()
            .table("admins")
            .select("*")
            .eq("email", email.lower())
            .single()
            .execute()
        )
    except APIError as exc:
        raise UnauthorizedError("Invalid credentials") from exc

    admin = response.data
    if not admin or not admin.get("is_active"):
        raise UnauthorizedError("Invalid credentials")

    if not verify_password(password, admin["password_hash"]):
        raise UnauthorizedError("Invalid credentials")

    get_supabase().table("admins").update({"last_login_at": datetime.utcnow().isoformat()}).eq("id", admin["id"]).execute()
    return admin


def build_login_payload(admin: dict) -> dict:
    token = create_access_token(
        str(admin["id"]),
        claims={"role": admin["role"], "email": admin["email"]},
    )
    safe_admin = {key: value for key, value in admin.items() if key != "password_hash"}
    return {
        "access_token": token,
        "token_type": "bearer",
        "admin": safe_admin,
    }

