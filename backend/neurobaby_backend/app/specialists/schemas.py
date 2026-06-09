from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, HttpUrl


class SpecialistBase(BaseModel):
    full_name: str = Field(min_length=2, max_length=160)
    specialty: str = Field(min_length=2, max_length=160)
    bio: str = Field(min_length=5, max_length=1200)
    photo_url: HttpUrl | None = None
    email: EmailStr
    phone: str | None = Field(default=None, min_length=7, max_length=32)
    years_experience: int = Field(default=0, ge=0, le=80)
    is_active: bool = True


class SpecialistCreate(SpecialistBase):
    service_ids: list[UUID] = Field(default_factory=list)


class SpecialistUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=160)
    specialty: str | None = Field(default=None, min_length=2, max_length=160)
    bio: str | None = Field(default=None, min_length=5, max_length=1200)
    photo_url: HttpUrl | None = None
    email: EmailStr | None = None
    phone: str | None = Field(default=None, min_length=7, max_length=32)
    years_experience: int | None = Field(default=None, ge=0, le=80)
    is_active: bool | None = None
    service_ids: list[UUID] | None = None


class SpecialistPublic(SpecialistBase):
    id: UUID
    service_ids: list[UUID] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime

