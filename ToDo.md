# ToDo: complete the X-Cellent frontend

Repo: `/home/rbnav/XcellentDayFront` (Next.js 16 App Router, React 19, Tailwind 4, TypeScript, UI in Spanish).
The backend lives in a separate repo (`SalazarDaniel/Real-Xcellentday`, FastAPI). This repo calls it through the `/api/:path*` rewrite in `next.config.ts` (`API_PROXY_TARGET`, default `http://localhost:8000`).

## Goal

Finish every screen of the Figma file, even where the backend has no endpoint yet.
Figma: https://www.figma.com/design/hdhlujqSGHvQnLQzkUvXOh/X-Cellent?node-id=20-2&p=f&t=dop8QjGOp54Vdvt9-0
(file key `hdhlujqSGHvQnLQzkUvXOh`; pages: `0:1` Page 1, `20:2` Page 2).

## Read this first

- `AGENTS.md` in this repo: Next.js 16 has breaking changes. Read `node_modules/next/dist/docs/` before writing Next code.
- The Figma MCP is on the Starter plan and was rate-limited (tool-call limit) during the previous migration and again in the last session. If it still fails, the user exports frames as PNGs to `design/` in this repo. Check whether `design/` exists before anything else. Read the PNGs with the image reader.
- Do not edit any code until you have compared the design against the routes below and written a gap list.

## What already exists (reuse, do not rebuild)

Routes (all implemented, no stubs): `/`, `/login`, `/registro`, `/eventos`, `/eventos/nuevo` (3-step wizard), `/eventos/[id]` (tabs: Pagos, Invitados, Presupuesto, Proveedores, Tareas), `/proveedores`, `/tareas`, `/usuarios`. Role guards use `RequireRole`; planner home is `/eventos`, admin home is `/usuarios`.

Shared code:
- `src/components/ui.tsx`: Button, Field, TextField, SelectField, TextAreaField, Card, StatCard, PageHeader, Modal, ModalActions, ProgressBar, Badge, StatusPill, Notice, Loading, Empty.
- `src/components/app-shell.tsx`, `auth-form.tsx` (AuthLayout, AuthField), `servicio.tsx` (icon/color per service type), `tareas.tsx`.
- `src/lib/api.ts` (`api`, `tokenStore`, `ApiError`), `use-api.ts` (`useApi`), `format.ts` (money, fecha, label maps), `types.ts`, `auth.tsx`.
- Theme in `src/app/globals.css` (`@theme`): canvas, sidebar, line, field, placeholder, sand, sand-soft, sage (paid/confirmed), honey (pending), rose (debt/declined). Fonts: Poppins (body), Playfair Display (display), Inter.

## Known gaps (from the earlier migration)

1. Pagos, Invitados, the provider modal and the landing were built from screenshots after the Figma limit hit. Spacing and typography may be off. Compare against the design and fix.
2. Landing page images are colour blocks. Replace them with the design's imagery (assets in `public/`).
3. The design has 8 provider types, the backend enum has 6. Add the missing ones to the frontend label/icon maps (`lib/format.ts`, `components/servicio.tsx`). Until the backend enum grows, send "Otro" on submit.
4. No password reset flow. Add `/recuperar` (form plus confirmation state). No backend call; simulate success.
5. Términos and Privacidad are plain text. Add static `/terminos` and `/privacidad` pages and link them from `/registro`.
6. The "Registrar nueva pareja" modal takes one name and one contact, then opens the wizard. Check whether the design wants more fields.
7. Any frame on Page 2 with no matching route: build one route or component per frame, following the `(app)` pattern.

## Rules for screens without backend support

- Build the full UI. Drive it from local state or fixtures in a clearly marked `src/lib/mock/` module, with the same shape as `useApi` returns, so wiring the real API later is a swap.
- No fake network calls and no silent failures. Mark each mocked screen with a short comment saying which endpoint is missing.

## Workflow

1. Check `design/` (or try the Figma MCP). Load the `figma-design-to-code` guidance before calling `get_design_context`. Call `create_session` before any other Figma tool.
2. Write the gap list, then implement in small slices on a branch `feat/complete-ui`.
3. Verify each slice: `npm run lint && npm run build` (CI runs the same). Then `npm run dev` and compare each route to its PNG.
4. Commit in Spanish, conventional style like the existing history (`feat(...)`, `fix(...)`). Merge into local `main` when done.
5. Do not push. The user pushes (or says when). The user's GitHub token now has the `workflow` scope, remote is `https://github.com/AvalosRuben/XcellentDayFront.git`.

## Known limits

- There is no test runner. Verification is lint, build and a visual check. Add Playwright only if the user asks.
- For routes that call the API (login, eventos, pagos), run the backend with `docker compose up` in the backend repo. Admin login: `admin@xcellentday.com` / `Admin12345`.
