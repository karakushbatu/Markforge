# AGENTS.md

## Mission

Build and maintain this project as a polished, public-facing web application powered by Microsoft's MarkItDown.

The product should not feel like a thin terminal wrapper. It should feel like a real, modern, well-designed application that people can use comfortably in the browser.

## Communication rules

- Use **English** for all code, comments, file names, documentation, commit messages, pull request text, architecture docs, and UI copy.
- Use **Turkish** when communicating directly with the repository owner in chat, progress updates, summaries, implementation notes, and explanations.
- Keep direct communication practical, concise, and focused on implementation progress.

## Core product idea

This repository should become a beautiful web-based GUI for MarkItDown.

The application should allow users to:
- upload files
- convert them into Markdown using MarkItDown
- edit the Markdown
- preview the rendered result
- copy or download the output
- use the product through a polished drag-and-drop workflow

## Product positioning

Treat this as a modern **document-to-markdown studio** rather than a plain utility.

The product should feel like:
- a clean web UI for MarkItDown
- a conversion workspace
- an editor + preview environment
- a serious open-source portfolio product

## Primary design authority

The repository's current UI implementation should serve as the active visual and UX reference unless the repository owner provides a new dedicated design document.

Follow it carefully for:
- layout direction
- spacing
- component style
- typography
- visual hierarchy
- interaction patterns
- overall product tone

If some design details are missing:
- infer them carefully from the implemented product direction
- stay modern, minimal, and polished
- avoid unrelated visual drift
- preserve consistency across the app

## Product priorities

1. Excellent UX
2. Reliable conversion flow
3. Clean architecture
4. Clear documentation
5. Public deployability
6. Fast iteration without unnecessary complexity

## Technical preferences

Prefer the following stack unless there is a strong reason not to:

- Frontend: Next.js + TypeScript + Tailwind CSS + shadcn/ui
- Editor: Monaco Editor
- Markdown preview: react-markdown with remark/rehype plugins
- Backend: FastAPI
- Conversion engine: MarkItDown
- Package manager: pnpm

## Architectural direction

Prefer a clean multi-app repository structure such as:
- `apps/web` for the frontend
- `apps/api` for the backend
- `docs/` for generated product and architecture docs

Keep responsibilities clearly separated:
- frontend handles UX, editing, preview, and interactions
- backend handles uploads, validation, MarkItDown integration, and response shaping

## Guardrails

- Do not replace MarkItDown's core role with custom conversion logic unless absolutely necessary.
- Do not add authentication in the MVP.
- Do not add billing in the MVP.
- Do not add a database unless a concrete feature truly requires it.
- Do not add collaboration features in the first version.
- Do not create excessive abstraction layers too early.
- Do not leave undocumented setup steps or environment variables.
- Do not ship messy or confusing loading and error states.

## UX principles

- The first-run experience should be clear and welcoming.
- Drag-and-drop should feel central to the product.
- Empty states should be polished and informative.
- Loading, success, warning, and error states should be obvious.
- The editor and preview should feel balanced and pleasant to use.
- Dark mode should look intentional and high quality.
- The UI should feel calm, fast, and modern.

## Engineering principles

- Prefer clean, explicit, maintainable code.
- Use strong typing where applicable.
- Keep modules focused.
- Favor readable solutions over clever ones.
- Handle edge cases and failure states clearly.
- Keep the app runnable at meaningful milestones.
- Prefer smaller polished progress over broad unfinished scaffolding.

## Backend principles

- Isolate MarkItDown integration in a dedicated service layer.
- Validate uploads safely.
- Return predictable structured responses.
- Make unsupported file types or dependency limitations explicit.
- Include a health endpoint.

## Frontend principles

- Make upload frictionless.
- Keep the workspace intuitive.
- Ensure copy/download/export actions are easy to find.
- Preserve user work where reasonable.
- Keep the UI aligned with the active product design direction.

## Deployment target

Optimize the MVP for easy public deployment on low-cost or free infrastructure.

Preferred direction:
- frontend on Vercel
- backend on Render or another Python-compatible host

## Definition of done

A feature is not done unless:
- it works locally
- it is documented
- key states and edge cases are handled
- it matches the design direction
- it does not break the main flow
- it leaves the repository in a coherent state

## Naming discipline

Use the current working product name if one is provided by the repository owner, but avoid hardcoding branding too deeply or in scattered places. Prefer centralized config/constants where practical to make renaming easier later.
