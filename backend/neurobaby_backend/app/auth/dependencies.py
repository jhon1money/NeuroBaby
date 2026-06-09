from collections.abc import Callable

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer

from app.auth.service import get_admin_by_id
from app.core.exceptions import ForbiddenError, UnauthorizedError
from app.core.security import decode_access_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_current_admin(token: str = Depends(oauth2_scheme)) -> dict:
    payload = decode_access_token(token)
    admin_id = payload.get("sub")
    if not admin_id:
        raise UnauthorizedError("Invalid token payload")
    return get_admin_by_id(str(admin_id))


def require_roles(*allowed_roles: str) -> Callable:
    def dependency(admin: dict = Depends(get_current_admin)) -> dict:
        if allowed_roles and admin.get("role") not in allowed_roles:
            raise ForbiddenError("This action requires a different role")
        return admin

    return dependency

