# 1. PWA first, parent-only, with a swappable mock data layer

- Status: Accepted
- Date: 2026-12-03
- Ticket: KAN-8

## Context

Yayago is a childcare marketplace for the Philippines. Its first market is Cebu, prices are in ₱, and it serves parents looking for a trustworthy yaya. The biggest early risk is the marketplace itself: whether parents trust it and whether yayas sign up. The technology is not the main risk. We need something tangible to put in front of parents and yayas during discovery interviews, quickly and cheaply, without committing to a backend design before we've validated the flows.

## Decision

1. **One responsive, installable PWA** built with Next.js (App Router), TypeScript and Tailwind, hosted on Vercel. Native apps wait until there's traction.
2. **Parents only in v1.** The yaya side (sign-up, profile editing, accepting bookings) is a later ticket. Early yaya supply is recruited offline (Facebook groups, agencies).
3. **No backend yet.** All reads and writes go through the `YayagoRepository` interface (`src/data/repository.ts`). v1 binds it to `localRepository`, which serves the sample yayas and saves the family profile, favorites and booking requests in the browser's localStorage. Swapping in Supabase means writing a new implementation and changing the single binding in `src/data/hooks.ts`.
4. **Domain rules are pure functions** in `src/domain/` (filtering, booking validation and pricing, family profile validation) with unit tests, so they carry over unchanged when the backend arrives.
5. **Philippines-specific domain model:** rates can be hourly, daily or monthly; booking types are one-time, stay-out and stay-in; trust badges are Valid ID, NBI Clearance, Barangay Clearance, TESDA and CPR/First Aid; location is a Cebu area name instead of GPS distance.
6. **Offline support via a small hand-written service worker** (`public/sw.js`) that precaches the main routes and serves pages network-first. We chose not to add a PWA plugin because of uncertain support for Next 16 + Turbopack. Push notifications are deferred.

## Consequences

- The demo works without accounts or servers, and data stays on one device. "Reset demo data" on the Profile tab clears it.
- Chat and payments are placeholders. Chat shows a canned preview thread after a booking request. There's no payment step. (Stripe Connect isn't available to Philippine businesses, so payments need their own decision, e.g. PayMongo or Xendit for GCash.)
- Trust badges are sample flags only. The UI labels them as sample data so the demo doesn't overstate verification.
- When the backend lands, `useSyncExternalStore`-based hooks need an async-aware replacement (e.g. a query library), but screens only consume the hooks, so the change stays contained.
