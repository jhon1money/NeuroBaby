from datetime import datetime
from types import SimpleNamespace
from uuid import UUID
from zoneinfo import ZoneInfo

from app.availability import service as availability_service


class FakeQuery:
    def __init__(self, rows):
        self.rows = rows
        self.filters = {}

    def select(self, *_args):
        return self

    def eq(self, key, value):
        self.filters[key] = value
        return self

    def order(self, *_args):
        return self

    def execute(self):
        rows = [
            row
            for row in self.rows
            if all(str(row.get(key)) == str(value) for key, value in self.filters.items())
        ]
        return SimpleNamespace(data=rows)


class FakeSupabase:
    def __init__(self, rows):
        self.rows = rows

    def table(self, name):
        assert name == "specialist_availability"
        return FakeQuery(self.rows)


def test_calculate_available_slots_excludes_busy_ranges(monkeypatch) -> None:
    specialist_id = UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
    service_id = UUID("11111111-1111-1111-1111-111111111111")
    rows = [
        {
            "specialist_id": str(specialist_id),
            "day_of_week": 0,
            "start_time": "09:00",
            "end_time": "12:00",
            "is_active": True,
        }
    ]

    monkeypatch.setattr(availability_service, "get_supabase", lambda: FakeSupabase(rows))
    monkeypatch.setattr(
        availability_service,
        "_ensure_specialist_offers_service",
        lambda *_args: ({}, {"duration_minutes": 60}),
    )
    monkeypatch.setattr(availability_service, "_blocked_ranges", lambda *_args: (False, []))
    monkeypatch.setattr(
        availability_service,
        "_busy_appointment_ranges",
        lambda *_args: [(availability_service._as_time("10:00"), availability_service._as_time("11:00"))],
    )
    monkeypatch.setattr(
        availability_service,
        "now_in_app_tz",
        lambda: datetime(2024, 12, 1, 8, 0, tzinfo=ZoneInfo("America/Santo_Domingo")),
    )

    result = availability_service.calculate_available_slots(
        specialist_id,
        service_id,
        datetime(2024, 12, 2).date(),
    )

    assert result["available_slots"] == ["09:00", "11:00"]

