import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

// In-memory stores for demo purposes (replace with DB in production)
const users = [];
const requests = [];
const services = [
  {
    id: 'svc1',
    name: 'Electrical Repair',
    description: 'Electrical issues and repairs',
    icon: '⚡',
    type: 'Electrical',
  },
  {
    id: 'svc2',
    name: 'Plumbing',
    description: 'Plumbing and water issues',
    icon: '🚰',
    type: 'Plumbing',
  },
  {
    id: 'svc3',
    name: 'Furniture Repair',
    description: 'Furniture fixing and maintenance',
    icon: '🪑',
    type: 'Furniture',
  },
  {
    id: 'svc4',
    name: 'General Maintenance',
    description: 'General maintenance and repairs',
    icon: '🔧',
    type: 'Other',
  },
];


function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = users.find((u) => u.id === payload.sub);
    if (!user) return res.status(401).json({ message: 'Invalid token user' });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

function requireRole(roles = []) {
  return (req, res, next) => {
    if (!roles.length) return next();
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Seed demo admin/worker/user (only once at boot)
(async function seed() {
  const alreadySeeded = users.length > 0;
  if (alreadySeeded) return;

  const seedUsers = [
    {
      id: 'admin1',
      username: 'admin',
      role: 'Admin',
      name: 'Admin User',
      email: 'admin@repair.com',
      phone: '923000000001',
      password: 'admin123',
    },
    {
      id: 'worker1',
      username: 'worker',
      role: 'Worker',
      name: 'Ahmed - Electrician',
      email: 'worker@repair.com',
      phone: '923100000001',
      specialization: 'Electrical',
      experience: '5 years',
      rating: 4.8,
      password: 'worker123',
    },
    {
      id: 'worker2',
      username: 'plumber',
      role: 'Worker',
      name: 'Ali - Plumber',
      email: 'plumber@repair.com',
      phone: '923200000002',
      specialization: 'Plumbing',
      experience: '7 years',
      rating: 4.9,
      password: 'worker123',
    },
    {
      id: 'worker3',
      username: 'carpenter',
      role: 'Worker',
      name: 'Hassan - Carpenter',
      email: 'carpenter@repair.com',
      phone: '923300000003',
      specialization: 'Furniture',
      experience: '6 years',
      rating: 4.7,
      password: 'worker123',
    },
    {
      id: 'user1',
      username: 'user',
      role: 'User',
      name: 'John Doe',
      email: 'user@repair.com',
      phone: '923400000004',
      password: 'user123',
    },
  ];

  for (const u of seedUsers) {
    const passwordHash = await bcrypt.hash(u.password, 10);
    const { password, ...rest } = u;
    users.push({ ...rest, passwordHash });
  }
})();

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, username, password } = req.body || {};

    if (!name || !email || !phone || !username || !password) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const usernameNorm = String(username).toLowerCase();
    if (users.some((u) => String(u.username).toLowerCase() === usernameNorm)) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);

    const newUser = {
      id: `user_${Date.now()}`,
      role: 'User',
      name,
      email,
      phone,
      username,
      passwordHash,
    };

    users.push(newUser);

    const token = signToken(newUser);
    return res.json({
      token,
      user: { id: newUser.id, role: newUser.role, name: newUser.name, email: newUser.email, phone: newUser.phone, username: newUser.username },
    });
  } catch (e) {
    return res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) return res.status(400).json({ message: 'Missing credentials' });

    const usernameNorm = String(username).toLowerCase();
    const user = users.find((u) => String(u.username).toLowerCase() === usernameNorm);
    if (!user) return res.status(401).json({ message: 'Invalid username or password' });

    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid username or password' });

    const token = signToken(user);

    return res.json({
      token,
      user: {
        id: user.id,
        role: user.role,
        name: user.name,
        email: user.email,
        phone: user.phone,
        username: user.username,
        ...(user.specialization ? { specialization: user.specialization } : {}),
        ...(user.experience ? { experience: user.experience } : {}),
        ...(typeof user.rating === 'number' ? { rating: user.rating } : {}),
      },
    });
  } catch (e) {
    return res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/auth/me', authRequired, (req, res) => {
  const u = req.user;
  return res.json({
    user: {
      id: u.id,
      role: u.role,
      name: u.name,
      email: u.email,
      phone: u.phone,
      username: u.username,
      ...(u.specialization ? { specialization: u.specialization } : {}),
      ...(u.experience ? { experience: u.experience } : {}),
      ...(typeof u.rating === 'number' ? { rating: u.rating } : {}),
    },
  });
});

// ---------------------- Requests API ----------------------
// Create request (User)
app.post('/api/requests', authRequired, requireRole(['User']), (req, res) => {
  const { name, type, description, location } = req.body || {};

  if (!name || !type || !description || !location) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const newRequest = {
    id: `REQ${Date.now()}`,
    name,
    type,
    description,
    location,
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
    createdBy: req.user.id,
  };

  requests.push(newRequest);
  return res.json({ request: newRequest });
});

// List requests
app.get('/api/requests', authRequired, (req, res) => {
  if (req.user.role === 'Admin') {
    return res.json({ requests });
  }

  if (req.user.role === 'Worker') {
    // Worker view filtered by specialization, as in your frontend
    const workerRequests = requests.filter((r) => r.type === req.user.specialization);
    return res.json({ requests: workerRequests });
  }

  // User view: show requests created by this user
  const userRequests = requests.filter((r) => r.createdBy === req.user.id);
  return res.json({ requests: userRequests });
});

function canTransition(currentStatus, nextStatus) {
  const transitions = {
    'Pending': ['In Progress'],
    'In Progress': ['Completed'],
  };
  return transitions[currentStatus]?.includes(nextStatus);
}

function pushStatusHistory(reqObj, nextStatus) {
  if (!reqObj.statusHistory) reqObj.statusHistory = [];
  reqObj.statusHistory.push({ status: nextStatus, at: new Date().toISOString() });
}


// Update request status (Admin only)
app.patch('/api/requests/:id', authRequired, requireRole(['Admin']), (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!status) return res.status(400).json({ message: 'Missing status' });

  const reqIndex = requests.findIndex((r) => r.id === id);
  if (reqIndex === -1) return res.status(404).json({ message: 'Request not found' });

  const currentStatus = requests[reqIndex].status;
  if (!canTransition(currentStatus, status)) {
    return res.status(400).json({ message: `Invalid transition: ${currentStatus} -> ${status}` });
  }

  pushStatusHistory(requests[reqIndex], status);
  requests[reqIndex] = { ...requests[reqIndex], status };
  return res.json({ request: requests[reqIndex] });

});

// Delete request (Admin only)
app.delete('/api/requests/:id', authRequired, requireRole(['Admin']), (req, res) => {
  const { id } = req.params;
  const before = requests.length;
  for (let i = requests.length - 1; i >= 0; i--) {
    if (requests[i].id === id) requests.splice(i, 1);
  }
  if (requests.length === before) return res.status(404).json({ message: 'Request not found' });
  return res.json({ ok: true });
});

// ---------------------- Workers API ----------------------
app.get('/api/workers', authRequired, requireRole(['Admin']), (req, res) => {
  const workers = users.filter((u) => u.role === 'Worker').map((w) => {
    const { passwordHash, ...rest } = w;
    return rest;
  });
  return res.json({ workers });
});

app.post('/api/workers', authRequired, requireRole(['Admin']), async (req, res) => {
  const { username, password, name, email, phone, specialization, experience, rating } = req.body || {};

  if (!username || !password || !name) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const usernameNorm = String(username).toLowerCase();
  if (users.some((u) => String(u.username).toLowerCase() === usernameNorm)) {
    return res.status(409).json({ message: 'Username already exists' });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);

  const newWorker = {
    id: `user_${Date.now()}`,
    role: 'Worker',
    username,
    passwordHash,
    name,
    email,
    phone,
    specialization,
    experience,
    rating: typeof rating === 'number' ? rating : rating !== undefined ? parseFloat(rating) : undefined,
  };

  users.push(newWorker);
  const { passwordHash: _ph, ...safe } = newWorker;
  return res.json({ worker: safe });
});

app.patch('/api/workers/:id', authRequired, requireRole(['Admin']), async (req, res) => {
  const { id } = req.params;
  const { username, password, name, email, phone, specialization, experience, rating } = req.body || {};

  const idx = users.findIndex((u) => u.id === id && u.role === 'Worker');
  if (idx === -1) return res.status(404).json({ message: 'Worker not found' });

  if (username) {
    const usernameNorm = String(username).toLowerCase();
    const conflict = users.some((u) => u.id !== id && u.role === 'Worker' && String(u.username).toLowerCase() === usernameNorm);
    if (conflict) return res.status(409).json({ message: 'Username already exists' });
  }

  const updated = { ...users[idx] };
  if (username) updated.username = username;
  if (password) updated.passwordHash = await bcrypt.hash(String(password), 10);
  if (name !== undefined) updated.name = name;
  if (email !== undefined) updated.email = email;
  if (phone !== undefined) updated.phone = phone;
  if (specialization !== undefined) updated.specialization = specialization;
  if (experience !== undefined) updated.experience = experience;
  if (rating !== undefined) updated.rating = typeof rating === 'number' ? rating : parseFloat(rating);

  users[idx] = updated;
  const { passwordHash: _ph, ...safe } = users[idx];
  return res.json({ worker: safe });
});

app.delete('/api/workers/:id', authRequired, requireRole(['Admin']), (req, res) => {
  const { id } = req.params;
  const before = users.length;
  for (let i = users.length - 1; i >= 0; i--) {
    if (users[i].id === id && users[i].role === 'Worker') users.splice(i, 1);
  }
  if (users.length === before) return res.status(404).json({ message: 'Worker not found' });
  return res.json({ ok: true });
});

// ---------------------- Services API ----------------------
app.get('/api/services', authRequired, (req, res) => {
  return res.json({ services });
});

app.post('/api/services', authRequired, requireRole(['Admin']), (req, res) => {
  const { name, description, icon, type } = req.body || {};
  if (!name || !description || !type) return res.status(400).json({ message: 'Missing fields' });

  const newService = {
    id: `svc_${Date.now()}`,
    name,
    description,
    icon: icon || '',
    type,
  };
  services.push(newService);
  return res.json({ service: newService });
});

app.delete('/api/services/:id', authRequired, requireRole(['Admin']), (req, res) => {
  const { id } = req.params;
  const before = services.length;
  const filtered = services.filter((s) => s.id !== id);
  services.splice(0, services.length, ...filtered);
  if (services.length === before) return res.status(404).json({ message: 'Service not found' });
  return res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});


