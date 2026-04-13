from fastapi.testclient import TestClient

from app.main import app
from app.services.markitdown_service import MarkItDownConversionError


client = TestClient(app)


def test_convert_document_returns_markdown(monkeypatch) -> None:
    class FakeMarkItDownService:
        def convert(self, _file_path) -> str:
            return "# Converted\n\nHello from Markforge."

    monkeypatch.setattr(
        "app.api.routes.MarkItDownService",
        FakeMarkItDownService,
    )

    response = client.post(
        "/api/v1/convert",
        files={"file": ("example.txt", b"hello", "text/plain")},
    )

    assert response.status_code == 200
    assert response.json() == {
        "filename": "example.txt",
        "extension": ".txt",
        "markdown": "# Converted\n\nHello from Markforge.",
        "warnings": [],
        "content_type": "text/plain",
    }


def test_convert_document_rejects_unsupported_extensions() -> None:
    response = client.post(
        "/api/v1/convert",
        files={"file": ("malware.exe", b"boom", "application/octet-stream")},
    )

    assert response.status_code == 400
    payload = response.json()
    assert payload["detail"]["code"] == "unsupported_file_type"
    assert ".txt" in payload["detail"]["allowed_extensions"]


def test_convert_document_returns_structured_conversion_error(monkeypatch) -> None:
    class FailingMarkItDownService:
        def convert(self, _file_path) -> str:
            raise MarkItDownConversionError("MarkItDown could not convert the uploaded file.")

    monkeypatch.setattr("app.api.routes.MarkItDownService", FailingMarkItDownService)

    response = client.post(
        "/api/v1/convert",
        files={"file": ("broken.txt", b"broken", "text/plain")},
    )

    assert response.status_code == 422
    payload = response.json()
    assert payload["detail"]["code"] == "conversion_failed"
    assert "optional dependencies" in payload["detail"]["hint"]
