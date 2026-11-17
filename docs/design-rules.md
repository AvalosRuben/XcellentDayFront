# Design rules

Rules for keeping the UI faithful to the X-Cellent Figma file
(`hdhlujqSGHvQnLQzkUvXOh`). Frame exports live in `design/`.

## Source of truth

1. **Colours come from the tokens** in `src/app/globals.css`, not from the JPEGs. The exports
   carry a uniform grey tint (white surfaces sample as `#f2f2f2`), so sampled colours are wrong.
2. **Layout, copy, order and sizes come from the frames.** When a frame and the code disagree on
   layout, the frame wins unless the row is listed as a deviation in [gap-list.md](gap-list.md).
3. All UI copy is in Spanish (es-MX). Money is MXN and dates use `fecha()` ("15 Dic 2025").

## Tokens

| Token | Value | Use |
|-------|-------|-----|
| `canvas` | `#fafaf9` | App content background, secondary card fills |
| `sidebar` | `#f5f5f4` | Sidebar background |
| `line` | `#e7e5e4` | Soft borders and dividers |
| `field` | `#f3f3f5` | Header search field |
| `placeholder` | `#717182` | Placeholder and muted icon colour |
| `sand` / `sand-soft` | `#c7b299` / `#e8dcc2` | Links and accents (legal links, highlights) |
| `sage` | `#7c9885` | Paid / confirmed |
| `honey` | `#d4a574` | Pending |
| `rose` | `#c98b8b` | Debt / overdue / declined |

Status colour is always the same triple: **sage = done, honey = pending, rose = problem**. Use
`StatusPill` with `tone` for table cells and the solid `bg-sage|honey|rose` cards for totals.

Text uses black at fixed opacities: `text-black` (primary), `/70` (secondary), `/60` (labels and
subtitles), `/50` (captions, uppercase table headers).

## Typography

- **Playfair Display** (`font-display`, weight 600): page titles (32px), card titles (22px),
  modal titles (28px), stat values, brand wordmark.
- **Poppins** (`font-sans`, default): body, labels, buttons.
- **Inter** (`font-inter`): the provider screen and modals, as in the frames.
- Uppercase micro-labels: 11px, `tracking-[0.3px]`, `text-black/50` (table headers, "CONTACTO").

## Shape and spacing

- Radius: `rounded-[10px]` for cards, inputs, buttons and modals. Auth screens are the exception:
  inputs and the main button have square corners (`AuthField`).
- Card: `Card` (white, `border-black/10`, 1px soft shadow). Tables sit in a `Card` with `shadow-none`.
- Page gaps: `gap-8` between page sections, `gap-6` inside a section, `gap-4` in card grids.
- Inputs: 50px tall by default; compact 40px inside the provider modal.
- Modals: 512px wide (`Modal`), 500px for the provider modal. Title, description, then fields.
  Modal actions are two equal buttons (pareja modal) or compact and right-aligned (provider modal).

## Components

Reuse before building. All of these live in `src/components/`:

- `ui.tsx`: `Button`, `Field`, `TextField`, `SelectField`, `TextAreaField`, `Card`, `StatCard`,
  `PageHeader`, `Modal`, `ModalActions`, `ProgressBar`, `Badge`, `StatusPill`, `Notice`,
  `Loading`, `Empty`.
- `auth-form.tsx`: `AuthLayout` (centered 448px column with "Volver") and `AuthField`.
- `app-shell.tsx`: sidebar, header search, alerts bell, `RequireRole`.
- `servicio.tsx`: icon and colours per provider type (`SERVICIO`, `ServicioIcon`, `ServicioBadge`).

## Provider types

The design has 8 types, each with an icon and a colour set (`bar`, `soft`, `badge`, `ink`):
Venue, Fotografía, Catering, Música, Flores, Pastelería, Decoración, Moda (plus "Otro" as a
fallback). The colours for Pastelería, Decoración and Moda are approximate: they were estimated
from the tinted JPEG, not read from Figma. Correct them when Figma access returns. Add a new type in `TIPO_SERVICIO` (`lib/format.ts`) and `SERVICIO`
(`components/servicio.tsx`) together.

## Accessibility (never cut)

- Every input has a visible label (`Field`); errors use `role="alert"` and `aria-invalid`.
- Icons are `aria-hidden`; icon-only buttons have `aria-label`.
- Focus ring: 2px black outline (global `:focus-visible` rule).
- Modals use the native `<dialog>` (focus trap and Esc for free).
- Tabs use `role="tablist"`/`role="tab"` with `aria-selected`.

## Intentional deviations

Features the frames do not show but the backend supports are kept: Tareas, Presupuesto and
Proveedores tabs, event filters, invitado editing, "Registrar pago". Full list in
[gap-list.md](gap-list.md). Do not remove them to match a frame.
