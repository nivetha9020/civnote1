import { INITIAL_STATE } from '../data/seedData';

const STORAGE_KEY = 'civnote_data_v1';

export const DEFAULT_SETTINGS = {
  eventReminders: true,
  requestAlerts: true,
  journalNudge: false,
  privateJournal: false,
  localAnalytics: true,
};

export const DEFAULT_REMINDERS = [
  {
    id: 'rem-seed-1',
    title: 'Email Council Member Alvarez library usage summary',
    date: '2027-01-11',
    time: '09:30',
    type: 'Follow-Up',
    notes: 'Send before the January budget vote.',
    completed: false,
  },
  {
    id: 'rem-seed-2',
    title: 'Riverbend District 4 Town Hall Meeting',
    date: '2027-01-08',
    time: '18:30',
    type: 'Meeting',
    notes: 'Riverbend Branch Library, Meeting Room A.',
    completed: false,
  },
];

export function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      ...INITIAL_STATE,
      lang: 'en',
      savedTopics: [],
      checkedRequirements: {},
      reminders: DEFAULT_REMINDERS,
      settings: DEFAULT_SETTINGS,
    };
  }

  return {
    ...INITIAL_STATE,
    ...raw,
    profile: {
      ...INITIAL_STATE.profile,
      ...(raw.profile && typeof raw.profile === 'object' ? raw.profile : {}),
    },
    entries: Array.isArray(raw.entries) ? raw.entries.filter((e) => e && e.id && e.title) : INITIAL_STATE.entries,
    services: Array.isArray(raw.services) ? raw.services : INITIAL_STATE.services,
    requests: Array.isArray(raw.requests) ? raw.requests : INITIAL_STATE.requests,
    events: Array.isArray(raw.events) ? raw.events : INITIAL_STATE.events,
    polls: Array.isArray(raw.polls) ? raw.polls : INITIAL_STATE.polls,
    reps: Array.isArray(raw.reps) ? raw.reps : INITIAL_STATE.reps,
    savedTopics: Array.isArray(raw.savedTopics) ? raw.savedTopics.filter((id) => typeof id === 'string') : [],
    checkedDocs: raw.checkedDocs && typeof raw.checkedDocs === 'object' ? raw.checkedDocs : {},
    checkedRequirements:
      raw.checkedRequirements && typeof raw.checkedRequirements === 'object' ? raw.checkedRequirements : {},
    reminders: Array.isArray(raw.reminders)
      ? raw.reminders.filter((r) => r && r.id && r.title)
      : DEFAULT_REMINDERS,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
    },
    lang: raw.lang === 'ta' ? 'ta' : 'en',
    theme: raw.theme === 'dark' ? 'dark' : 'light',
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return sanitizeState(null);
    const parsed = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch {
    return sanitizeState(null);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true, error: null };
  } catch (err) {
    const msg =
      err?.name === 'QuotaExceededError'
        ? 'Local storage is full. Please export a backup and remove old entries.'
        : 'Could not save data locally. Check your browser privacy settings.';
    return { ok: false, error: msg };
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return sanitizeState(null);
}

export function getStorageStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const bytes = new Blob([raw]).size;
    return { bytes, kb: (bytes / 1024).toFixed(1) };
  } catch {
    return { bytes: 0, kb: '0.0' };
  }
}

export function validateEntry(entry) {
  if (!entry || !String(entry.title || '').trim()) {
    return { ok: false, error: 'Entry title is required.' };
  }
  if (String(entry.title).trim().length > 140) {
    return { ok: false, error: 'Entry title must be 140 characters or fewer.' };
  }
  const hrs = Number(entry.hours);
  if (Number.isNaN(hrs) || hrs < 0 || hrs > 24) {
    return { ok: false, error: 'Civic hours must be between 0 and 24.' };
  }
  return { ok: true, error: null };
}

export function validateReminder(reminder) {
  if (!reminder || !String(reminder.title || '').trim()) {
    return { ok: false, error: 'Reminder title is required.' };
  }
  if (!reminder.date) {
    return { ok: false, error: 'Please select a valid reminder date.' };
  }
  return { ok: true, error: null };
}

export function generateRequestId() {
  const num = Math.floor(1100 + Math.random() * 8800);
  return `CIV-2026-${num}`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatShortDate(iso) {
  if (!iso) return { month: '', day: '' };
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return { month: '', day: '' };
  const dt = new Date(y, m - 1, d);
  return {
    month: dt.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: String(d),
  };
}

export function todayISO() {
  const dt = new Date();
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function exportJournalJSON(state) {
  try {
    const payload = {
      app: 'CivNote',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `civnote-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    return { ok: true };
  } catch {
    return { ok: false, error: 'Failed to export backup file.' };
  }
}

export function parseBackupJSON(text) {
  try {
    const parsed = JSON.parse(text);
    const candidate = parsed?.app === 'CivNote' && parsed?.data ? parsed.data : parsed;
    if (!candidate || typeof candidate !== 'object') {
      return { ok: false, error: 'Backup file format is invalid.' };
    }
    if (!Array.isArray(candidate.entries) && !candidate.profile) {
      return { ok: false, error: 'This file does not look like a CivNote backup.' };
    }
    return { ok: true, state: sanitizeState(candidate) };
  } catch {
    return { ok: false, error: 'Could not read JSON file. Please verify the file is valid.' };
  }
}
