def appointment_email_subject(event: str, appointment: dict) -> str:
    public_code = appointment.get("public_code", "Neurobaby")
    subjects = {
        "created": f"Neurobaby appointment request received - {public_code}",
        "confirmed": f"Neurobaby appointment confirmed - {public_code}",
        "cancelled": f"Neurobaby appointment cancelled - {public_code}",
        "rescheduled": f"Neurobaby appointment rescheduled - {public_code}",
        "reminder": f"Neurobaby appointment reminder - {public_code}",
    }
    return subjects.get(event, f"Neurobaby appointment update - {public_code}")


def appointment_email_body(event: str, appointment: dict) -> str:
    status = appointment.get("status", "pending")
    service = appointment.get("service_name") or appointment.get("service", "Selected service")
    specialist = appointment.get("specialist_name") or appointment.get("specialist", "Selected specialist")
    event_intro = {
        "created": "We received your appointment request. Our team will review it and contact you if needed.",
        "confirmed": "Your appointment has been confirmed.",
        "cancelled": "Your appointment has been cancelled.",
        "rescheduled": "Your appointment has been rescheduled.",
        "reminder": "This is a friendly reminder about your upcoming appointment.",
    }.get(event, "There is an update about your appointment.")

    return f"""
Hello {appointment.get("guardian_name", "family")},

{event_intro}

Patient: {appointment.get("patient_name")}
Guardian: {appointment.get("guardian_name")}
Service: {service}
Specialist: {specialist}
Date: {appointment.get("appointment_date") or appointment.get("date")}
Time: {appointment.get("start_time") or appointment.get("time")}
Status: {status}
Public code: {appointment.get("public_code")}

You can use the public code to consult the appointment status without creating an account.

With care,
Neurobaby Team
""".strip()

