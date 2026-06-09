from functools import lru_cache
from typing import Literal

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "Neurobaby API"
    environment: Literal["development", "staging", "production"] = "development"
    debug: bool = False
    app_timezone: str = "America/Santo_Domingo"

    supabase_url: str
    supabase_service_role_key: SecretStr

    jwt_secret_key: SecretStr
    jwt_algorithm: str = "HS256"
    jwt_access_token_minutes: int = 720

    cors_origins: str = "http://localhost:5173"
    trusted_hosts: str = "*"

    slot_step_strategy: Literal["service_duration", "fixed"] = "service_duration"
    fixed_slot_step_minutes: int = 30
    appointment_public_code_prefix: str = "NB"

    enable_email_delivery: bool = False
    email_from: str = "appointments@neurobaby.local"
    smtp_host: str | None = None
    smtp_port: int = 587
    smtp_username: str | None = None
    smtp_password: SecretStr | None = None
    smtp_use_tls: bool = True

    appointment_rate_limit_per_hour: int = 10

    @staticmethod
    def _split_csv(value: str) -> list[str]:
        return [item.strip() for item in value.split(",") if item.strip()]

    @property
    def cors_origin_list(self) -> list[str]:
        return self._split_csv(self.cors_origins)

    @property
    def trusted_host_list(self) -> list[str]:
        return self._split_csv(self.trusted_hosts)


@lru_cache
def get_settings() -> Settings:
    return Settings()
