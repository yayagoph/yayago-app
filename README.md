# Yayago

Find, compare and book a trusted yaya in Cebu. This is the parent-facing PWA preview (KAN-8). It runs on sample data with no backend. See [ADR 0001](docs/adr/0001-pwa-first-with-mock-data-layer.md) and the [glossary](GLOSSARY.md).

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

To try install and offline mode, run a production build (the service worker is only registered in production):

```bash
pnpm build && pnpm start
```

## Checks

```bash
pnpm lint
pnpm typecheck    # generates route types, then runs tsc
pnpm test         # Vitest unit tests for domain rules
```

## Layout

| Path              | What lives there                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/app/`        | Routes: welcome, onboarding, home/bookings/messages/profile tabs, find yayas, yaya profile, booking request, chat |
| `src/components/` | Shared UI (buttons, cards, chips, sheet, yaya cards, family profile form)                                         |
| `src/domain/`     | Types and pure rules: filtering, booking validation and pricing, family profile validation                        |
| `src/data/`       | `YayagoRepository` interface, the localStorage implementation, sample yayas and React hooks                       |
| `public/sw.js`    | Service worker for offline support                                                                                |

## Demo tips

- First visit shows the welcome slides. **Profile → Reset demo data** starts over.
- On a pending booking, **Demo: yaya accepts** simulates the yaya's reply.
