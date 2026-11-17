# Gap list: design vs. implementation

Compared on 2026-11-16. Source: the frame exports in `design/` (Figma MCP was rate-limited, so
no frame was read from Figma directly). One row per frame, plus the ToDo items that have no frame.

Status values: **done** (fixed in `feat/complete-ui`), **no change** (code already matches,
judged by reading the code against the frame; app routes were not rendered because the backend
was down, so a visual check is still pending),
**deviation** (code differs on purpose, keep), **blocked** (needs input from the owner).

## Per frame

| Frame | Route | Status | Notes |
|-------|-------|--------|-------|
| `login.jpeg` | `/login` | done | "¿Olvidaste tu contraseña?" now links to `/recuperar` instead of an inline hint. Layout, copy and button match. |
| `signup.jpeg` | `/registro` | done | "Términos y Condiciones" and "Política de Privacidad" now link to `/terminos` and `/privacidad`. The landing footer links to them too. |
| `signup.jpeg` | `/registro` | deviation | The password rule hint ("Mínimo 8 caracteres…") is not in the frame. Kept: the backend enforces it, and the user needs to know before submitting. |
| `Eventos.jpeg` | `/eventos` | no change (visual pending) | Header, four stat cards and 2-column event cards match. |
| `Eventos.jpeg` | `/eventos` | deviation | Extra: "Tareas" nav item, status filter pills, draft badges ("Borrador · paso N de 3"). The frame's "Próximo" badge has no backend state; the code shows `ESTADO_BODA` labels. |
| `RegistrarParejas.jpeg` | `/eventos` modal | no change | Same four fields (pareja, fecha, contacto, lugar) and buttons. ToDo gap 6 closed: the design asks for nothing more. |
| `Pagos.jpeg` | `/eventos/[id]?tab=pagos` | no change (visual pending) | Info card, three coloured totals, donut and table match the frame's layout. |
| `Pagos.jpeg` | `/eventos/[id]` | deviation | The frame has 2 tabs (Pagos, Invitados). The code also has Presupuesto, Tareas and Proveedores, backed by real endpoints. The "Registrar pago" column is extra. |
| `Invitados.jpeg` | `/eventos/[id]?tab=invitados` | no change (visual pending) | Three coloured counters and the table match. |
| `Invitados.jpeg` | `/eventos/[id]?tab=invitados` | deviation | Extra: "Agregar invitado" button, edit/delete actions, inline RSVP select. |
| `Proveedores.jpeg` | `/proveedores` | done (visual pending) | 8 provider types (adds Pastelería, Decoración, Moda; colours approximate). Phones show as `+52 55 1234 5678`. |
| `AñadirProveedores.jpeg` | `/proveedores` modal | done (visual pending) | Contacto, Teléfono and Correo marked required and validated (on edit too). Buttons right-aligned and compact as in the frame. |
| `AñadirProveedores.jpeg` | `/proveedores` modal | deviation | Phone placeholder is `55 1234 5678`, not `+52 55 1234 5678`: the input takes the 10 digits the backend stores. |

## ToDo items without a frame

| Item | Status | Notes |
|------|--------|-------|
| 1. Spacing of Pagos, Invitados, provider modal, landing | partly done / blocked | Pagos and Invitados match by code reading; visual check pending. Provider modal fixed. Landing: no frame exported. |
| 2. Landing imagery | done | Owner supplied the hero and gallery photos: `public/hero-mesa.jpg`, `agenda.jpg`, `flor.jpg`, rendered with `next/image`. No landing frame yet, so layout is unchanged. |
| 3. 8 provider types | done | See [technical-approach.md](technical-approach.md#provider-types). |
| 4. `/recuperar` | done | Form plus confirmation state, no backend call. |
| 5. `/terminos`, `/privacidad` | done (draft copy) | Full draft text (LFPDPPP for privacy). A visible notice says it is pending legal review. |
| 6. Pareja modal fields | no change | See table above. |
| 7. Page 2 frames without a route | blocked | Only 8 frames were exported and all map to existing routes. Need the remaining Page 2 frames (or Figma access) to know if any are missing. |

## Housekeeping

- `design/` is local reference only and is in `.gitignore`. The duplicate `design/signup` was deleted.
