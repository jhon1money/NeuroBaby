from pydantic import BaseModel


class DashboardStats(BaseModel):
    total_appointments: int
    pending_appointments: int
    confirmed_appointments: int
    cancelled_appointments: int
    completed_appointments: int
    active_services: int
    active_specialists: int

