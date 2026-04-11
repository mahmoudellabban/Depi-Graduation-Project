# Lumiere (frontend)

Production-oriented **React + Vite** storefront and **admin dashboard** for a skincare e-commerce backend. State is split intentionally:

- **Redux Toolkit** for client UI state: authentication, cart lines, and small UI flags.
- **TanStack React Query** for server state: products, orders, recommendations, and admin analytics.

## Tech stack

- React 19 + TypeScript
- Vite
- TailwindCSS
- Ant Design
- Redux Toolkit + React Redux
- TanStack React Query
- Axios
- React Router

## Getting started

Install dependencies:

```bash
npm install
```

Create a local env file from the template:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment variables

| Name | Description |
| --- | --- |
| `VITE_API_URL` | Backend origin, e.g. `http://localhost:3000` |
| `VITE_API_PREFIX` | API mount path, e.g. `/api` |
| `VITE_APP_NAME` | Optional display name |

The Axios client resolves requests to:

`{VITE_API_URL}{VITE_API_PREFIX}/...`

## Project structure

```text
src/
  core/                 # App wiring (config, store, router, providers, guards)
  modules/
    client/             # Storefront module (layouts, routes, pages, features)
    admin/              # Admin module
    shared/             # Small cross-cutting module pieces (e.g. NotFound)
  shared/               # Shared UI + domain utilities usable by any module
```

### Module conventions

- **`modules/<area>/pages`**: route-level screens.
- **`modules/<area>/features`**: cohesive UI flows (forms, wizards) composed into pages.
- **`modules/<area>/routes`**: route configuration fragments composed in `core/router/AppRouter.tsx`.
- **`modules/<area>/layouts`**: shared shells (client chrome vs admin chrome).
- **`shared/services`**: Axios-backed API accessors. Keep them thin; normalize response shapes here.
- **`shared/hooks`**: reusable hooks, especially React Query query hooks.
- **`shared/types`**: TypeScript types and constants shared across modules.

## Routing

### Client

- `/` home
- `/login` sign-in (JWT stored in Redux + `localStorage` hydration)
- `/products` product list (React Query example)
- `/products/:productId` product details (add-to-cart writes to Redux)
- `/quiz` skin quiz placeholder
- `/cart` cart (protected)
- `/profile` profile + recommendations sample (protected)

### Admin

Requires authentication **and** one of:

- `ADMIN`
- `PRODUCT_MANAGER`

Routes:

- `/admin` redirects to `/admin/dashboard`
- `/admin/dashboard`
- `/admin/products`
- `/admin/orders`

Guards are implemented as nested layouts using `Outlet`:

- `ProtectedRoute` ensures a JWT is present.
- `RoleGate` ensures the user role is allowed for admin screens.

## Backend integration notes

This repo assumes REST-ish JSON endpoints under the configured prefix. The service layer includes **light response normalization** (for example, products list can be either `{ data: Product[] }` or `{ products: Product[] }`).

When your backend differs:

1. Update the matching function in `src/shared/services/*Service.ts`.
2. Update `src/shared/types/*` to match payloads.
3. Keep React Query `queryKey` shapes stable (see `src/shared/constants/query-keys.ts`).

## Team conventions (recommended)

- Prefer **feature folders** under `modules/*/features` when a page grows beyond a single responsibility.
- Prefer **React Query** for anything fetched from the server; prefer **Redux** for session + cart UX that should remain instant and offline-friendly.
- Keep Ant Design usage behind **`src/shared/components`** when you want consistent variants across modules.
- Avoid importing `modules/admin` from `modules/client` (and vice versa). Share code via `src/shared/*` or `src/core/*`.

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — typecheck + production bundle
- `npm run preview` — preview the bundle
- `npm run lint` — ESLint
