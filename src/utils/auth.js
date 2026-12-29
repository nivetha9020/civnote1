const USERS_KEY = 'civnote_users_v1';
const SESSION_KEY = 'civnote_session_v1';

const DEMO_USERS = [
  {
    id: 'user-demo-1',
    name: 'Maya Patel',
    email: 'maya@civnote.app',
    passwordHash: btoa('Civic1234'),
    createdAt: '2025-09-14',
  },
];

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return DEMO_USERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEMO_USERS;
  } catch {
    return DEMO_USERS;
  }
}

function writeUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore quota errors
  }
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function registerUser({ name, email, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = readUsers();

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!isValidEmail(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (String(password || '').length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }
  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: 'An account with this email already exists. Please sign in.' };
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: btoa(password),
    createdAt: new Date().toISOString().slice(0, 10),
  };

  writeUsers([...users, newUser]);

  const session = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    isGuest: false,
  };
  saveSession(session);
  return { ok: true, session };
}

export function loginUser({ email, password }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = readUsers();

  if (!isValidEmail(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!password) {
    return { ok: false, error: 'Please enter your password.' };
  }

  const match = users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!match || match.passwordHash !== btoa(password)) {
    return { ok: false, error: 'Invalid email or password. Try maya@civnote.app / Civic1234.' };
  }

  const session = {
    id: match.id,
    name: match.name,
    email: match.email,
    isGuest: false,
  };
  saveSession(session);
  return { ok: true, session };
}

export function createGuestSession() {
  const session = {
    id: 'guest',
    name: 'Guest Citizen',
    email: '',
    isGuest: true,
  };
  saveSession(session);
  return session;
}

export function saveSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore
  }
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}
