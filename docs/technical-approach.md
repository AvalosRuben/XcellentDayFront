# Technical approach

Stack: Next.js 16 App Router, React 19, Tailwind 4, TypeScript. No test runner.
Next 16 has breaking changes: read `node_modules/next/dist/docs/` before writing Next code
(see `AGENTS.md`).

## Route pattern

Each route is a thin server `page.tsx` that exports `metadata` and renders one client view:

```tsx
// src/app/registro/page.tsx
export const metadata: Metadata = { title: "Crea tu cuenta" };
export default function Page() {
  return <RegistroForm />;
}
```

- Public screens (`/`, `/login`, `/registro`, `/recuperar`, `/terminos`, `/privacidad`) live at
  the top level of `src/app/`. Pages with no interactivity (legal pages) stay server components.
- Signed-in screens live under `src/app/(app)/`, whose layout wraps them in `AppShell`.
- Role checks use `RequireRole`. The planner's home is `/eventos`; the admin's is `/usuarios`.
- A view that reads `useSearchParams()` must be wrapped in `<Suspense>` in its `page.tsx`
  (see `/login`).

## Data

- `lib/api.ts`: `api<T>(path, { method, body })` calls `/api/*`, which `next.config.ts` rewrites
  to the FastAPI backend (`API_PROXY_TARGET`, default `http://localhost:8000`). It throws
  `ApiError` with `status`, `message` and per-field `errores` (`err.campo("nombre")`).
- `lib/use-api.ts`: `useApi<T>(path)` returns `{ data, setData, error, loading, reload }`.
  Call `reload()` after a mutation.
- The session token is in `sessionStorage` (`tokenStore`). A 401 logs the user out.
- Types mirror the backend schemas in `lib/types.ts`. Do not add fields the API does not send.

## Forms

- Controlled state with a single `form` object and a `set(key)` helper.
- Client validation only for what the user can fix before submit; the backend stays the
  authority. Show server field errors with `error={err?.campo("campo")}`, and the general
  message in a `Notice tone="danger"`.
- Edit modals reset their state when the edited record changes (the `abiertoPara` pattern in
  `proveedores-view.tsx` and `invitados.tsx`).

## Screens without backend support

- Build the full UI. Drive it from local state, or from fixtures in `src/lib/mock/` with the same
  shape `useApi` returns, so wiring the real API later is a swap.
- No fake network calls (no `setTimeout` pretending to be a request) and no silent failures.
- Put a comment at the top of the screen naming the missing endpoint, and show the user a short
  notice that the feature is not live yet.

Current mocked screens:

| Route | Missing endpoint | Behaviour |
|-------|------------------|-----------|
| `/recuperar` | password reset request (e.g. `POST /api/auth/recuperar`) | Shows the confirmation state locally and tells the user no email is sent yet. |
| `/terminos`, `/privacidad` | none (static) | Draft copy pending legal review. |

## Provider types

The design has 8 types; the backend `TipoServicio` enum has 6
(`BANQUETE, MUSICA, FOTOGRAFIA, FLORES, LUGAR, OTRO`).

- `TipoServicio` (`lib/types.ts`) stays equal to the backend enum, because it types API data.
- `TipoServicioUI` adds `PASTELERIA`, `DECORACION`, `MODA`. The label map (`TIPO_SERVICIO`) and
  the icon/colour map (`SERVICIO`) cover all `TipoServicioUI` values.
- The provider modal offers all 8 types. `tipoParaApi()` sends the 3 design-only types as `OTRO`.
  This is lossy: a provider saved as "Moda" comes back as "Otro". Remove `tipoParaApi()` once the
  backend enum grows.
- The list filter only offers the 6 backend types, since the design-only ones can never match.

## Verification

Run these for every slice (CI runs the same):

```bash
npm run lint && npm run build
```

Then `npm run dev` and compare each changed route against its frame in `design/` (local only, git-ignored). Routes that
call the API need the backend: `docker compose up` in the backend repo
(admin: `admin@xcellentday.com` / `Admin12345`).

## Git

- Work on a feature branch, commit in Spanish with conventional prefixes (`feat(...)`, `fix(...)`,
  `docs(...)`), merge into local `main`.
- Do not push. The owner pushes.
