from fastapi import APIRouter, Depends

from app.auth.dependencies import get_current_admin
from app.auth.schemas import LoginRequest
from app.auth.service import authenticate_admin, build_login_payload
from app.core.responses import success_response

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/login")
def login(payload: LoginRequest) -> dict:
    admin = authenticate_admin(payload.email, payload.password)
    return success_response(build_login_payload(admin), "Login successful")


@router.get("/me")
def me(admin: dict = Depends(get_current_admin)) -> dict:
    safe_admin = {key: value for key, value in admin.items() if key != "password_hash"}
    return success_response(safe_admin, "Authenticated admin")


@router.post("/logout")
def logout() -> dict:
    return success_response({"revoked": False}, "Logout accepted")

