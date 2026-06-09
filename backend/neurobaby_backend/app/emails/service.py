import logging
import smtplib
from email.message import EmailMessage

from app.config import get_settings
from app.database import get_supabase
from app.emails.templates import appointment_email_body, appointment_email_subject

logger = logging.getLogger(__name__)


def _log_email(to_email: str, subject: str, body: str, status: str, error: str | None = None) -> None:
    try:
        get_supabase().table("email_logs").insert(
            {
                "to_email": to_email,
                "subject": subject,
                "body": body,
                "status": status,
                "error_message": error,
            }
        ).execute()
    except Exception as exc:  # pragma: no cover - logging must never break booking flow
        logger.warning("Unable to persist email log: %s", exc)


def _send_smtp(to_email: str, subject: str, body: str) -> None:
    settings = get_settings()
    if not settings.smtp_host:
        raise RuntimeError("SMTP host is not configured")

    message = EmailMessage()
    message["From"] = settings.email_from
    message["To"] = to_email
    message["Subject"] = subject
    message.set_content(body)

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
        if settings.smtp_use_tls:
            smtp.starttls()
        if settings.smtp_username and settings.smtp_password:
            smtp.login(settings.smtp_username, settings.smtp_password.get_secret_value())
        smtp.send_message(message)


def send_appointment_email(event: str, appointment: dict) -> None:
    to_email = appointment.get("email")
    if not to_email:
        return

    subject = appointment_email_subject(event, appointment)
    body = appointment_email_body(event, appointment)
    settings = get_settings()

    if not settings.enable_email_delivery:
        _log_email(to_email, subject, body, "queued")
        return

    try:
        _send_smtp(to_email, subject, body)
        _log_email(to_email, subject, body, "sent")
    except Exception as exc:  # pragma: no cover - external provider failure
        logger.exception("Email delivery failed")
        _log_email(to_email, subject, body, "failed", str(exc))

