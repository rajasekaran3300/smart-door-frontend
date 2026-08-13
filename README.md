# Smart Door Security System — Frontend

Angular 18 (standalone components) + Angular Material.

## Setup

```
npm install
npm start
```

Runs on `http://localhost:4200`, expects the backend at `http://localhost:8080/api`
(configurable in `src/environments/environment.ts`).

## Structure

- `core/` — guards, interceptors, services, models (singleton, app-wide)
- `shared/` — reusable presentation components (status badge, etc.)
- `layouts/` — auth-layout (login/signup shell) and main-layout (sidenav shell)
- `features/auth` — login, signup
- `features/dashboard` — current status, today's counts, recent events
- `features/history` — calendar-style timeline with Today/Yesterday/This Week/Custom filters
- `features/notification` — unread notification panel

## Flow

1. Splash screen checks for a stored JWT and redirects to `/login` or `/dashboard`.
2. Login/Signup call the backend, store access + refresh tokens.
3. Dashboard polls `/api/door/status` every 5s (swap for WebSocket/SSE later) and shows:
   - 🟢/🔴 current status, last opened/closed timestamps
   - today's open/close counts
   - recent events list
4. History page groups events by date into a timeline, with filter presets.
5. Notifications page lists unread door-open alerts, marks them read on dismiss.
