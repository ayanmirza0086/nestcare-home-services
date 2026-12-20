import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { authRouter } from "./routes/auth.routes.js";
import { requestsRouter } from "./routes/requests.routes.js";
import { usersRouter } from "./routes/users.routes.js";

import { ensureSeedData } from "./seed/seed.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: false,
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => res.json({ ok: true }));

// Seed demo data
ensureSeedData();

app.use("/api/auth", authRouter);
app.use("/api/requests", requestsRouter);
app.use("/api/users", usersRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[backend] listening on http://localhost:${port}`);
});

