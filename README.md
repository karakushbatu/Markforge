# Markforge

Markforge is a polished document-to-markdown studio built on top of Microsoft's MarkItDown. It turns the core conversion engine into a public-facing product with drag-and-drop uploads, a focused editing workspace, live preview, and export-ready Markdown output.

## Why this exists

MarkItDown is powerful, but most people do not want to live in a terminal. Markforge wraps that capability in a modern web application that feels comfortable, fast, and deployable.

## Tech stack

- Frontend: Next.js, TypeScript, Tailwind CSS, Monaco Editor
- Markdown preview: react-markdown with remark-gfm
- Backend: FastAPI
- Conversion engine: MarkItDown
- Package manager: pnpm

## Repository structure

```text
apps/
  api/     FastAPI backend and MarkItDown service layer
  web/     Next.js frontend
docs/
  architecture.md
  api-contract.md
  deployment.md
  adr/
```

## Local setup

### Prerequisites

- Node.js 20+
- pnpm 10+
- Python 3.11+

### 1. Install frontend dependencies

```bash
pnpm install
```

### 2. Create a Python virtual environment

```bash
cd apps/api
python -m venv .venv
.venv\Scripts\activate
pip install -e .
```

### 3. Configure environment variables

Copy `.env.example` values into your local environment. The frontend expects:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

The backend supports:

```bash
MARKFORGE_MAX_UPLOAD_MB=25
MARKFORGE_ALLOWED_EXTENSIONS=.pdf,.docx,.pptx,.xlsx,.xls,.doc,.ppt,.md,.txt,.html,.csv,.json,.xml
MARKFORGE_CORS_ORIGINS=http://localhost:3000
```

### 4. Run the backend

```bash
cd apps/api
.venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Run the frontend

```bash
pnpm dev:web
```

Visit `http://localhost:3000`.

## Key flows

- Drag a file into the upload surface or use the file picker
- Send the file to FastAPI
- Convert with MarkItDown in a dedicated service layer
- Edit Markdown in Monaco
- Preview rendered Markdown live
- Copy or download the final `.md` output

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | Frontend base URL for the API |
| `MARKFORGE_MAX_UPLOAD_MB` | No | Maximum accepted upload size |
| `MARKFORGE_ALLOWED_EXTENSIONS` | No | Comma-separated extension allowlist |
| `MARKFORGE_CORS_ORIGINS` | No | Comma-separated CORS origins |

## MarkItDown limitations

MarkItDown supports many formats, but some document types rely on optional system or Python dependencies. Markforge surfaces those failures as structured API errors instead of hiding them.

The preview intentionally does not render raw HTML from Markdown. This is a security choice to reduce XSS risk in a public-facing product.

## Deployment direction

- Frontend: Vercel with `apps/web` as the root directory
- Backend: Render or another Python-compatible service running `uvicorn app.main:app`

See [docs/deployment.md](/c:/Users/Batu/Documents/GitHub/Markforge/docs/deployment.md) for details.

## Documentation

- [Architecture](/c:/Users/Batu/Documents/GitHub/Markforge/docs/architecture.md)
- [API Contract](/c:/Users/Batu/Documents/GitHub/Markforge/docs/api-contract.md)
- [Deployment Guide](/c:/Users/Batu/Documents/GitHub/Markforge/docs/deployment.md)
- [ADR 0001](/c:/Users/Batu/Documents/GitHub/Markforge/docs/adr/0001-monorepo-and-stack.md)

## Roadmap

- Expand recent conversion history
- Add diff mode between converted and edited Markdown
- Add a heading outline panel
- Add lightweight frontend tests
