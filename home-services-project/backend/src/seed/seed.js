import bcrypt from "bcryptjs";
import { loadUsers, saveUsers, loadRequests, saveRequests } from "../lib/storage.js";

let seeded = false;

export function ensureSeedData() {
  if (seeded) return;
  seeded = true;

  const users = loadUsers();
  if (users.length === 0) {
    const DEFAULT_USERS = [
      {
        id: "admin1",
        username: "admin",
        password: "admin123",
        role: "Admin",
        name: "Admin User",
        email: "admin@repair.com",
        phone: "923000000001",
      },
      {
        id: "worker1",
        username: "worker",
        password: "worker123",
        role: "Worker",
        name: "Ahmed - Electrician",
        email: "worker@repair.com",
        phone: "923100000001",
        specialization: "Electrical",
        experience: "5 years",
        rating: 4.8,
      },
      {
        id: "worker2",
        username: "plumber",
        password: "worker123",
        role: "Worker",
        name: "Ali - Plumber",
        email: "plumber@repair.com",
        phone: "923200000002",
        specialization: "Plumbing",
        experience: "7 years",
        rating: 4.9,
      },
      {
        id: "worker3",
        username: "carpenter",
        password: "worker123",
        role: "Worker",
        name: "Hassan - Carpenter",
        email: "carpenter@repair.com",
        phone: "923300000003",
        specialization: "Furniture",
        experience: "6 years",
        rating: 4.7,
      },
      {
        id: "user1",
        username: "user",
        password: "user123",
        role: "User",
        name: "John Doe",
        email: "user@repair.com",
        phone: "923400000004",
      },
    ];

    const hashed = DEFAULT_USERS.map((u) => ({
      ...u,
      passwordHash: bcrypt.hashSync(u.password, 10),
    }));

    for (const u of hashed) delete u.password;

    saveUsers(hashed);
  }

  const requests = loadRequests();
  if (requests.length === 0) {
    // leave empty by default
    saveRequests([]);
  }
}

