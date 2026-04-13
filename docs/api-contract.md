# API Contract

## Base URL

Local development default:

```text
http://localhost:8000
```

## Endpoints

### `GET /health`

Health check endpoint.

#### Response `200`

```json
{
  "status": "ok",
  "service": "markforge-api"
}
```

### `POST /api/v1/convert`

Accepts a multipart file upload and returns converted Markdown.

#### Request

`multipart/form-data`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `file` | binary | Yes | Source document to convert |

#### Success response `200`

```json
{
  "filename": "QuarterlyReport.pdf",
  "extension": ".pdf",
  "markdown": "# Quarterly Report\n\n...",
  "warnings": [],
  "content_type": "application/pdf"
}
```

#### Validation error `400`

```json
{
  "detail": {
    "code": "unsupported_file_type",
    "message": "Files with extension '.exe' are not supported.",
    "allowed_extensions": [".pdf", ".docx", ".pptx"]
  }
}
```

#### Dependency or conversion error `422`

```json
{
  "detail": {
    "code": "conversion_failed",
    "message": "MarkItDown could not convert the uploaded file.",
    "hint": "Some formats require optional dependencies to be installed on the server."
  }
}
```

#### Payload too large `413`

```json
{
  "detail": {
    "code": "file_too_large",
    "message": "The uploaded file exceeds the configured upload limit."
  }
}
```

## Response semantics

- `markdown` is the raw Markdown string used to populate the editor.
- `warnings` is reserved for non-fatal issues and optional dependency notes.
- `extension` is normalized to lowercase.
