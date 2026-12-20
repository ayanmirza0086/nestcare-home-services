# Repair & Maintenance System — Architecture & Design

## 1) Overview

A role-based web application for submitting and managing maintenance/repair requests.

### Roles

- **Admin**: manages workers and all requests
- **Worker**: handles requests assigned to their specialization
- **User**: submits requests and tracks status

### Persistence & State

- **Authentication**: backend issues a **JWT**; frontend stores the decoded `user` in `localStorage.currentUser` for fast route guarding.
- **Requests/Workers/Services**: currently stored in the frontend (localStorage) via `src/utils/localStorage.js`.

## 2) High-level Architecture

### Client (React + Vite)

- **Routing**: `src/App.jsx`
- **Route Guard**: `src/components/ProtectedRoute.jsx`
- **Authentication Utilities**: `src/utils/auth.js`
- **API Client**: `src/utils/apiClient.js`

Flow:

1. User registers (`/register`) → frontend calls `POST /api/auth/register`
2. User logs in (`/login`) → frontend calls `POST /api/auth/login` → backend returns `{ token, user }`
3. Frontend saves `user` in `localStorage` → `ProtectedRoute` enables access.

### Server (Node + Express)

- **Entry**: `server.js`
- **Endpoints**:
  - `GET  /api/health`
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET  /api/auth/me` (Bearer token)
- **Auth**: JWT + bcrypt (password hashing)

## 3) Data Model (Auth)

- `User`
  - `id`, `username`, `role`, `name`, `email`, `phone`
  - worker profile fields: `specialization`, `experience`, `rating`
  - password stored as `passwordHash` (bcrypt)

> Note: current server storage is **in-memory** for demo. Replace with a DB for production.

## 4) Request/Domain Logic (Frontend)

Requests are manipulated through `src/utils/localStorage.js`:

- `getRequests`, `addRequest`, `updateRequest`, `deleteRequest`
- admin helpers like `validateAdminPassword`

> For full backend connectivity, these APIs should also be moved to Express and secured with JWT.

## 5) Security Considerations (Next)

- Replace in-memory server users with a real database.
- Move requests/workers/services CRUD to the backend.
- Use `Authorization: Bearer <token>` on protected requests.
- Store JWT in **httpOnly cookie** (recommended) instead of localStorage.
- Add input validation and rate limiting.

## 6) Extensibility

A good next step is a layered backend structure:

- `routes/` (HTTP)
- `controllers/` (business logic)
- `services/` (DB access)
- `middleware/` (JWT verification + role checks)

## 7) Run Instructions

### Backend

- `npm run server`
- Server: `http://localhost:4000`

### Frontend

- `npm run dev`
- UI: `http://localhost:5173` (or whatever Vite prints)

## 8) Seed Credentials (Backend)

- admin / admin123
- worker / worker123
- plumber / worker123
- carpenter / worker123
- user / user123
