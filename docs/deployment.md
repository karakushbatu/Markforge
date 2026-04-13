# Deployment Guide

## Target shape

- `apps/web` on Vercel
- `apps/api` on Render

This keeps the static and interactive frontend cheap to host while preserving a Python runtime for MarkItDown.

## Frontend on Vercel

### Project settings

- Framework preset: Next.js
- Root directory: `apps/web`
- Install command: `pnpm install`
- Build command: `pnpm build`

### Environment variables

- `NEXT_PUBLIC_API_BASE_URL=https://your-api-service.onrender.com`

## Backend on Render

Create a Python web service pointed at this repository.

### Suggested settings

- Root directory: `apps/api`
- Build command: `pip install -e .`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### Environment variables

- `MARKFORGE_CORS_ORIGINS=https://your-frontend.vercel.app`
- `MARKFORGE_MAX_UPLOAD_MB=25`
- `MARKFORGE_ALLOWED_EXTENSIONS=.pdf,.docx,.pptx,.xlsx,.xls,.doc,.ppt,.md,.txt,.html,.csv,.json,.xml`

## Operational notes

- Some MarkItDown formats may require optional extras or system packages. If a deployment target lacks those dependencies, the API returns a structured conversion error instead of a generic crash.
- Keep upload limits conservative for low-cost hosting tiers.
- If you need broader office document coverage later, add explicit dependency notes to the backend service image or build step.

## CORS

Restrict CORS to the deployed frontend origin. Avoid using `*` in production.

## Health checks

Render health check path:

```text
/health
```
