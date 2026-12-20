# Next Improvements (Backend + System Efficiency)

## Authentication + Authorization

- [ ] Add refresh tokens or short-lived access tokens
- [ ] Move JWT storage from localStorage to httpOnly cookie
- [ ] Add request-level authorization (Admin/Worker/User) middleware

## Domain APIs (Requests/Workers/Services)

- [ ] Implement CRUD endpoints for:
  - [ ] Requests: create/update/status transitions
  - [ ] Workers: list/update/delete
  - [ ] Services: list/add/delete
- [ ] Remove frontend localStorage writes for these domains

## Architecture Refactor (Professional structure)

- [ ] Split server.js into:
  - `src/server.js` (bootstrap)
  - `src/routes/auth.js`
  - `src/routes/requests.js`
  - `src/middleware/authRequired.js`
  - `src/middleware/requireRole.js`
  - `src/services/userService.js`

## Performance

- [ ] Add caching for worker/service lists (with invalidation)
- [ ] Add pagination/filtering for request lists

## Monitoring

- [ ] Add structured logging (pino/winston)
- [ ] Add error middleware + request IDs
