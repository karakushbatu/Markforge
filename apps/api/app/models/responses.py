from pydantic import BaseModel, Field


class ConversionResponse(BaseModel):
    filename: str
    extension: str
    markdown: str
    warnings: list[str] = Field(default_factory=list)
    content_type: str | None = None


class ErrorDetail(BaseModel):
    code: str
    message: str
    hint: str | None = None
    allowed_extensions: list[str] | None = None
