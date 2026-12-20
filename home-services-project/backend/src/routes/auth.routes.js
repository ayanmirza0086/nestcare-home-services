import express from "express";
import bcrypt from "bcryptjs";

import { loadUsers, saveUsers } from "../lib/storage.js";
import { signToken } from "../lib/auth.js";
import { requireAuth } from "../middleware/authMiddleware.js";

export const authRouter = express.Router();

authRouter.post("/register", (req, res) => {
  const { name, email, phone, username, password } = req.body || {};

  if (!name?.trim()) return res.status(400).json({ message: "Name is required" });
  if (!email?.trim()) return res.status(400).json({ message: "Email is required" });
  if (!phone?.trim()) return res.status(400).json({ message: "Phone is required" });
  if (!username?.trim()) return res.status(400).json({ message: "Username is required" });
  if (!password?.trim()) return res.status(400).json({ message: "Password is required" });

  const users = loadUsers();
  const usernameExists = users.some(
    (u) => String(u.username).toLowerCase() === String(username).toLowerCase()
  );
  if (usernameExists) return res.status(409).json({ message: "Username already exists" });

  const newUser = {
    id: `user_${Date.now()}`,
    role: "User",
    name,
    email,
    phone,
    username,
    passwordHash: bcrypt.hashSync(password, 10),
  };

  users.push(newUser);
  saveUsers(users);

  return res.status(201).json({ id: newUser.id, role: newUser.role });
});

authRouter.post("/login", (req, res) => {
  const { username, password } = req.body || {};

  if (!username?.trim() || !password?.trim()) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const users = loadUsers();
  const usernameNorm = String(username).toLowerCase();
  const user = users.find(
    (u) => String(u.username).toLowerCase() === usernameNorm && bcrypt.compareSync(password, u.passwordHash)
  );


  if (!user) return res.status(401).json({ message: "Invalid username or password" });

  const token = signToken(user);
  const { passwordHash, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

authRouter.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

