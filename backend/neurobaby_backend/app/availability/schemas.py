from datetime import date, datetime, time
from uuid import UUID

from pydantic import BaseModel, Field, model_validator


class AvailabilityBase(BaseModel):
    specialist_id: UUID
    day_of_week: int = Field(ge=0, le=6, description="0=Monday, 6=Sunday")
    start_time: time
    end_time: time
    is_active: bool = True

    @model_validator(mode="after")
    def validate_time_range(self) -> "AvailabilityBase":
        if self.start_time >= self.end_time:
            raise ValueError("start_time must be before end_time")
        return self


class AvailabilityCreate(AvailabilityBase):
    pass


class AvailabilityUpdate(BaseModel):
    day_of_week: int | None = Field(default=None, ge=0, le=6)
    start_time: time | None = None
    end_time: time | None = None
    is_active: bool | None = None

    @model_validator(mode="after")
    def validate_time_range(self) -> "AvailabilityUpdate":
        if self.start_time and self.end_time and self.start_time >= self.end_time:
            raise ValueError("start_time must be before end_time")
        return self


class BlockedDateCreate(BaseModel):
    specialist_id: UUID
    block_date: date
    reason: str = Field(min_length=2, max_length=240)
    is_full_day: bool = True
    start_time: time | None = None
    end_time: time | None = None

    @model_validator(mode="after")
    def validate_partial_block(self) -> "BlockedDateCreate":
        if not self.is_full_day:
            if not self.start_time or not self.end_time:
                raise ValueError("Partial blocks require start_time and end_time")
            if self.start_time >= self.end_time:
                raise ValueError("start_time must be before end_time")
        return self


class AvailabilityPublic(AvailabilityBase):
    id: UUID
    created_at: datetime
    updated_at: datetime


class AvailableSlotsResponse(BaseModel):
    specialist_id: UUID
    service_id: UUID
    date: date
    available_slots: list[str]

