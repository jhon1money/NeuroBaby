from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field

AdminRole = Literal["admin", "receptionist", "specialist"]


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class AdminPublic(BaseModel):
    id: UUID
    email: EmailStr
    full_name: str
    role: AdminRole
    is_active: bool
    created_at: datetime | None = None
    updated_at: datetime | None = None


class TokenData(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin: AdminPublic

