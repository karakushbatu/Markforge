# Architecture

## Overview

Markforge is a two-app monorepo:

- `apps/web` serves the user-facing product UI
- `apps/api` owns file validation, MarkItDown integration, and response shaping

The split keeps the browser experience independent from conversion concerns and makes low-cost deployment straightforward.

## Frontend

The web app is built with Next.js App Router and TypeScript.

Core responsibilities:

- Present the landing page and workspace in one cohesive experience
- Handle drag-and-drop and file picker uploads
- Persist edited Markdown locally
- Render live Markdown preview
- Provide copy, download, and reset actions

Key modules:

- `app/page.tsx`: page shell
- `components/markforge-app.tsx`: client-side orchestration
- `components/upload-zone.tsx`: drag-and-drop and file picker surface
- `components/workspace-shell.tsx`: editor, preview, and actions

## Backend

The API is built with FastAPI.

Core responsibilities:

- Health checks
- Safe upload handling
- Extension and size validation
- MarkItDown execution through a dedicated service
- Predictable structured JSON responses

Key modules:

- `app/main.py`: FastAPI application assembly
- `app/api/routes.py`: endpoints
- `app/services/markitdown_service.py`: conversion layer
- `app/core/config.py`: runtime configuration

## Request flow

1. User selects or drops a file in the frontend.
2. Frontend posts the file to `POST /api/v1/convert`.
3. Backend validates extension and file size.
4. Backend stores the upload in a temporary file with a safe generated name.
5. MarkItDown converts the file to Markdown.
6. Backend returns Markdown plus file metadata and warnings when relevant.
7. Frontend loads the Markdown into Monaco and mirrors it to preview.

## State model

Frontend state is browser-local and intentionally lightweight:

- current upload metadata
- converted markdown
- edited markdown
- request status
- recent conversions in localStorage

No database is used in the MVP.

## Security notes

- The API uses an extension allowlist and upload size limits.
- Uploaded filenames are not trusted for storage paths.
- Markdown preview does not enable raw HTML rendering by default, reducing XSS exposure.
- CORS is configurable and restricted to known origins in deployment.

## Design system direction

The frontend uses centralized tokens and a deliberately product-led composition system. The first viewport is upload-first by design, with the drag-and-drop surface treated as the main object on the page rather than a secondary utility block.
