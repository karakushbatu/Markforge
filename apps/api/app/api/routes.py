import os
from pathlib import Path
from tempfile import NamedTemporaryFile

from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.core.config import get_settings
from app.models.responses import ConversionResponse
from app.services.markitdown_service import (
    MarkItDownConversionError,
    MarkItDownService,
    MarkItDownUnavailableError,
)


router = APIRouter()
settings = get_settings()


def _normalized_extension(filename: str) -> str:
    return Path(filename).suffix.lower()


async def _read_upload(upload: UploadFile) -> bytes:
    try:
        return await upload.read()
    except OSError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "code": "upload_read_failed",
                "message": "The uploaded file could not be read.",
            },
        ) from exc


@router.post("/api/v1/convert", response_model=ConversionResponse)
async def convert_document(file: UploadFile = File(...)) -> ConversionResponse:
    filename = file.filename or "upload"
    extension = _normalized_extension(filename)

    if extension not in settings.normalized_extensions:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "code": "unsupported_file_type",
                "message": f"Files with extension '{extension or 'unknown'}' are not supported.",
                "allowed_extensions": sorted(settings.normalized_extensions),
            },
        )

    payload = await _read_upload(file)
    if len(payload) > settings.max_upload_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail={
                "code": "file_too_large",
                "message": "The uploaded file exceeds the configured upload limit.",
            },
        )

    temp_path: Path | None = None
    try:
        with NamedTemporaryFile(delete=False, suffix=extension) as temp_file:
            temp_file.write(payload)
            temp_path = Path(temp_file.name)

        service = MarkItDownService()
        markdown = service.convert(temp_path)
    except MarkItDownUnavailableError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "code": "markitdown_unavailable",
                "message": str(exc),
                "hint": "Install MarkItDown and any required optional dependencies for target file types.",
            },
        ) from exc
    except MarkItDownConversionError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail={
                "code": "conversion_failed",
                "message": str(exc),
                "hint": "Some formats require optional dependencies to be installed on the server.",
            },
        ) from exc
    finally:
        await file.close()
        if temp_path and temp_path.exists():
            os.unlink(temp_path)

    return ConversionResponse(
        filename=filename,
        extension=extension,
        markdown=markdown,
        warnings=[],
        content_type=file.content_type,
    )
