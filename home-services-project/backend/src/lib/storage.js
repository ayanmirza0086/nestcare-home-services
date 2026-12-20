// Simple in-memory + JSON-file persistence.
// This is meant for demo/dev use.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "../../data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const USERS_PATH = path.join(DATA_DIR, "users.json");
const REQUESTS_PATH = path.join(DATA_DIR, "requests.json");

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const txt = fs.readFileSync(filePath, "utf8");
    if (!txt) return fallback;
    return JSON.parse(txt);
  } catch {
    return fallback;
  }
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

export function loadUsers() {
  return readJson(USERS_PATH, []);
}

export function saveUsers(users) {
  writeJson(USERS_PATH, users);
}

export function loadRequests() {
  return readJson(REQUESTS_PATH, []);
}

export function saveRequests(requests) {
  writeJson(REQUESTS_PATH, requests);
}

