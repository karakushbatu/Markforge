from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="MARKFORGE_",
        case_sensitive=False,
        extra="ignore",
    )

    max_upload_mb: int = Field(default=25, ge=1, le=200)
    allowed_extensions: str = (
        ".pdf,.docx,.pptx,.xlsx,.xls,.doc,.ppt,.md,.txt,.html,.csv,.json,.xml"
    )
    cors_origins: str = Field(default="http://localhost:3000")

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_mb * 1024 * 1024

    @property
    def normalized_extensions(self) -> set[str]:
        return {
            value.strip().lower()
            for value in self.allowed_extensions.split(",")
            if value.strip()
        }

    @property
    def parsed_cors_origins(self) -> list[str]:
        return [
            value.strip()
            for value in self.cors_origins.split(",")
            if value.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    return Settings()
