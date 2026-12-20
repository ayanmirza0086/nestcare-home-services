import express from "express";

import { loadRequests, saveRequests, loadUsers } from "../lib/storage.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

export const requestsRouter = express.Router();

function pushStatusHistory(request, { status, actor }) {
  const at = new Date().toISOString();
  if (!request.statusHistory) request.statusHistory = [];
  request.statusHistory.push({ status, at, by: actor || "system" });
}

requestsRouter.get("/", requireAuth, (req, res) => {
  const all = loadRequests();
  const user = req.user;

  // Role-based visibility
  if (user.role === "Admin") {
    return res.json({ requests: all });
  }

  if (user.role === "Worker") {
    // Worker sees requests matching their specialization
    const worker = loadUsers().find((u) => u.id === user.id);
    const specialization = worker?.specialization;
    return res.json({ requests: all.filter((r) => r.type === specialization) });
  }

  // User sees only their requests
  return res.json({ requests: all.filter((r) => r.userId === user.id) });
});

requestsRouter.post("/", requireAuth, requireRole(["User"]), (req, res) => {
  const body = req.body || {};
  const { name, email, phone, type, location, description } = body;

  if (!type?.trim() || !location?.trim() || !description?.trim()) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const requests = loadRequests();
  const user = req.user;

  const request = {
    id: `REQ${Date.now()}`,
    userId: user.id,
    name: name || user.name,
    email: email || user.email,
    phone: phone || user.phone,
    type,
    location,
    description,
    status: "Pending",
    date: new Date().toISOString().split("T")[0],
    statusHistory: [],
  };

  pushStatusHistory(request, { status: "Pending", actor: user.username });

  requests.push(request);
  saveRequests(requests);

  res.status(201).json({ request });
});

requestsRouter.patch(
  "/:id",
  requireAuth,
  requireRole(["Admin"]),
  (req, res) => {
    const { id } = req.params;
    const updates = req.body || {};
    const { status } = updates;

    if (!status) return res.status(400).json({ message: "Missing status" });

    const requests = loadRequests();
    const index = requests.findIndex((r) => r.id === id);
    if (index === -1) return res.status(404).json({ message: "Request not found" });

    requests[index].status = status;
    pushStatusHistory(requests[index], { status, actor: req.user.username });

    saveRequests(requests);
    return res.json({ request: requests[index] });
  }
);

requestsRouter.delete("/:id", requireAuth, requireRole(["Admin"]), (req, res) => {
  const { id } = req.params;
  const requests = loadRequests();
  const filtered = requests.filter((r) => r.id !== id);
  saveRequests(filtered);
  res.status(204).end();
});

