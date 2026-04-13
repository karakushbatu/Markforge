# ADR 0001: Monorepo and Stack Selection

## Status

Accepted

## Context

The product needs a polished web frontend and a Python backend powered by MarkItDown. The MVP must remain easy to understand and deploy.

## Decision

Use a two-app monorepo:

- Next.js + TypeScript + Tailwind CSS for the frontend
- FastAPI + Python for the backend
- pnpm for JavaScript workspace management

## Consequences

### Positive

- Clean separation between UX and conversion logic
- Natural fit for MarkItDown's Python ecosystem
- Easy deployment split across Vercel and Render
- Room to scale without introducing premature shared complexity

### Negative

- Two runtime environments increase setup steps
- Local development requires running two processes
