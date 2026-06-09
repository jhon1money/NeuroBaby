from datetime import date, datetime, time
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, field_validator

AppointmentStatus = Literal["pending", "confirmed", "cancelled", "completed", "no_show", "rescheduled"]


class AppointmentCreate(BaseModel):
    guardian_name: str = Field(min_length=2, max_length=160)
    patient_name: str = Field(min_length=2, max_length=160)
    patient_age: int = Field(ge=0, le=21)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=32)
    service_id: UUID
    specialist_id: UUID
    appointment_date: date
    start_time: time
    reason: str = Field(min_length=5, max_length=1500)
    notes: str | None = Field(default=None, max_length=2000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        allowed = set("0123456789+() -")
        if any(char not in allowed for char in value):
            raise ValueError("phone contains invalid characters")
        digits = [char for char in value if char.isdigit()]
        if len(digits) < 7 or len(digits) > 15:
            raise ValueError("phone must contain 7 to 15 digits")
        return value.strip()


class AppointmentStatusUpdate(BaseModel):
    status: AppointmentStatus
    note: str | None = Field(default=None, max_length=1000)


class AppointmentReschedule(BaseModel):
    appointment_date: date
    start_time: time
    note: str | None = Field(default=None, max_length=1000)


class AppointmentPublic(BaseModel):
    id: UUID | None = None
    public_code: str
    status: AppointmentStatus
    guardian_name: str
    patient_name: str
    patient_age: int
    email: EmailStr
    phone: str
    service_id: UUID
    specialist_id: UUID
    appointment_date: date
    start_time: time
    end_time: time
    reason: str
    notes: str | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None

