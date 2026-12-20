import express from "express";
import bcrypt from "bcryptjs";

import { loadUsers, saveUsers } from "../lib/storage.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

export const usersRouter = express.Router();

// Admin: list users
usersRouter.get("/", requireAuth, requireRole(["Admin"]), (req, res) => {
  const users = loadUsers();
  res.json({ users: users.map(({ passwordHash, ...u }) => u) });
});

// Admin: update user
usersRouter.patch("/:id", requireAuth, requireRole(["Admin"]), (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};

  const users = loadUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  if (updates.password) {
    updates.passwordHash = bcrypt.hashSync(updates.password, 10);
    delete updates.password;
  }

  users[index] = { ...users[index], ...updates };
  saveUsers(users);

  const { passwordHash, ...safeUser } = users[index];
  res.json({ user: safeUser });
});

// Admin: delete user
usersRouter.delete("/:id", requireAuth, requireRole(["Admin"]), (req, res) => {
  const { id } = req.params;
  const users = loadUsers();
  const filtered = users.filter((u) => u.id !== id);
  saveUsers(filtered);
  res.status(204).end();
});

