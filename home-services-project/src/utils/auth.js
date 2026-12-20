// Authentication utility functions


import { api } from "./apiClient";

const CURRENT_USER_KEY = "currentUser";

// Default credentials are now provided by backend. We keep localStorage for session only.

const USERS_KEY = "users";
const SERVICES_KEY = "services";
const WORKERS_KEY = "workers";

function getAuthToken() {
  return localStorage.getItem("authToken");
}

async function apiAuthGet(path) {
  return api.request(path, { token: getAuthToken() });
}

async function apiAuthPost(path, body) {
  return api.request(path, { method: "POST", body, token: getAuthToken() });
}

async function apiAuthPatch(path, body) {
  return api.request(path, { method: "PATCH", body, token: getAuthToken() });
}

async function apiAuthDelete(path) {
  return api.request(path, { method: "DELETE", token: getAuthToken() });
}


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

// Initialize default users if empty
export const initializeUsers = () => {
  const existing = localStorage.getItem(USERS_KEY);
  if (!existing) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
};

// Get all users
export const getAllUsers = () => {
  initializeUsers();
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

// Get all workers
export const getAllWorkers = () => {
  return getAllUsers().filter((user) => user.role === "Worker");
};

// Login user (via backend JWT)
export const loginUser = async (username, password) => {
  try {
    const usernameNorm = String(username).trim();
    const res = await api.request("/api/auth/login", {
      method: "POST",
      body: { username: usernameNorm, password },
    });

    const { token, user } = res || {};
    if (!token || !user) return null;

    localStorage.setItem("authToken", token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  } catch {
    return null;
  }
};




// Get current user
export const getCurrentUser = () => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.removeItem("authToken");
};

// Check if user is logged in
export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

// Add new user (Admin only)
export const addUser = (userData) => {
  const users = getAllUsers();
  const newUser = {
    id: `user_${Date.now()}`,
    ...userData,
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return newUser;
};

// Register user (via localStorage)
// Returns created user object, or null on error.
export const registerUser = async (userData) => {
  try {
    const users = getAllUsers();
    const usernameNorm = String(userData.username).toLowerCase();

    const usernameExists = users.some(
      (u) => String(u.username).toLowerCase() === usernameNorm
    );

    if (usernameExists) return null;

    const created = addUser({
      ...userData,
      // ensure we store plaintext password like existing defaults
      password: userData.password,
    });

    const { password: _pw, ...safeUser } = created;
    return safeUser;
  } catch (e) {
    return null;
  }
};



// Update user (Admin only)
export const updateUser = (userId, updates) => {
  const users = getAllUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return users[index];
  }
  return null;
};

// Delete user (Admin only)
export const deleteUser = (userId) => {
  const users = getAllUsers();
  const filtered = users.filter((u) => u.id !== userId);
  localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
};

// Get services
export const getServices = () => {
  const data = localStorage.getItem(SERVICES_KEY);
  return data
    ? JSON.parse(data)
    : [
        {
          id: "svc1",
          name: "Electrical Repair",
          description: "Electrical issues and repairs",
          icon: "⚡",
          type: "Electrical",
        },
        {
          id: "svc2",
          name: "Plumbing",
          description: "Plumbing and water issues",
          icon: "🚰",
          type: "Plumbing",
        },
        {
          id: "svc3",
          name: "Furniture Repair",
          description: "Furniture fixing and maintenance",
          icon: "🪑",
          type: "Furniture",
        },
        {
          id: "svc4",
          name: "General Maintenance",
          description: "General maintenance and repairs",
          icon: "🔧",
          type: "Other",
        },
      ];
};

// Add service (Admin only)
export const addService = (serviceData) => {
  const services = getServices();
  const newService = {
    id: `svc_${Date.now()}`,
    ...serviceData,
  };
  services.push(newService);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  return newService;
};

// Delete service (Admin only)
export const deleteService = (serviceId) => {
  const services = getServices();
  const filtered = services.filter((s) => s.id !== serviceId);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(filtered));
};
