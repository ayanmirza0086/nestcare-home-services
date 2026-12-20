# Backend Migration TODO (requests/workers/services)

## Completed

- Implemented backend auth endpoints (server.js already had /api/auth/\*)
- Implemented backend in-memory CRUD endpoints for:
  - Requests: POST/GET/PATCH/DELETE under `/api/requests`
  - Workers: CRUD under `/api/workers`
  - Services: GET/POST/DELETE under `/api/services`

## Next (required)

1. Add frontend API wrapper for requests/workers/services
   - Create `src/utils/apiRequests.js` (recommended) using `api.request()` with `token: localStorage.getItem('authToken')`
   - Functions:
     - getRequests()
     - createRequest(payload)
     - updateRequestStatus(id, status)
     - deleteRequest(id)
     - getWorkers(), createWorker(), updateWorker(), deleteWorker()
     - getServices(), createService(), deleteService()

2. Update request UI to call backend
   - `src/components/RequestForm.jsx`
     - Replace `addRequest` localStorage call with `POST /api/requests`
   - `src/components/RequestList.jsx`
     - Replace `updateRequest` / `deleteRequest` localStorage calls with PATCH/DELETE `/api/requests/:id`

3. Update pages that list requests
   - `src/pages/Dashboard.jsx`
   - `src/pages/RoleDashboard.jsx`
   - `src/pages/AdminRequests.jsx`
   - `src/pages/WorkerRequests.jsx`
   - Replace `getRequests()` localStorage with `GET /api/requests`

4. Update admin worker + services UI
   - `src/pages/AdminWorkers.jsx`
     - Replace `auth.js` localStorage worker CRUD with backend `/api/workers`
   - `src/pages/Services.jsx`
     - Replace `auth.js` localStorage services with backend `/api/services`
     - Replace `getAllWorkers()` usage with backend `/api/workers` (admin list) OR add a public endpoint.

5. Remove/stop using `src/utils/localStorage.js` for requests/workers/services
   - Keep only if still needed for other legacy features.

6. Smoke test
   - Run backend: `npm run server`
   - Run frontend: `npm run dev`
   - Login using seed accounts and verify:
     - Submit request -> appears in dashboard
     - Admin can change status Pending -> In Progress -> Completed
     - Worker sees only requests matching specialization
