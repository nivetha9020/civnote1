import React, { useMemo, useState } from 'react';
import {
  Bell,
  Plus,
  Calendar,
  Clock,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
  HardDrive,
  Flag,
  Landmark,
} from 'lucide-react';
import { formatDate, todayISO } from '../utils/storage';
import { Modal } from '../components/BadgeHelpers';

const REMINDER_TYPES = ['Meeting', 'Follow-Up', 'Deadline', 'Volunteering', 'Voting'];

export default function NotificationsView({
  reminders = [],
  events = [],
  requests = [],
  onSaveReminder,
  onToggleReminder,
  onDeleteReminder,
  onNavigate,
}) {
  const [filter, setFilter] = useState('All'); // 'All' | 'Pending' | 'Completed'
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState('09:00');
  const [type, setType] = useState('Follow-Up');
  const [notes, setNotes] = useState('');

  const openNew = () => {
    setEditing(null);
    setTitle('');
    setDate(todayISO());
    setTime('09:00');
    setType('Follow-Up');
    setNotes('');
    setModalOpen(true);
  };

  const openEdit = (rem) => {
    setEditing(rem);
    setTitle(rem.title);
    setDate(rem.date || todayISO());
    setTime(rem.time || '09:00');
    setType(rem.type || 'Follow-Up');
    setNotes(rem.notes || '');
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSaveReminder({
      id: editing?.id || `rem-${Date.now()}`,
      title: title.trim(),
      date,
      time,
      type,
      notes: notes.trim(),
      completed: Boolean(editing?.completed),
    });
    setModalOpen(false);
  };

  const filteredReminders = useMemo(() => {
    return [...reminders]
      .filter((r) => {
        if (filter === 'Pending') return !r.completed;
        if (filter === 'Completed') return r.completed;
        return true;
      })
      .sort((a, b) => {
        if (Boolean(a.completed) !== Boolean(b.completed)) return a.completed ? 1 : -1;
        return (a.date || '').localeCompare(b.date || '');
      });
  }, [reminders, filter]);

  const upcomingEvents = events.filter((e) => e.rsvp).slice(0, 3);
  const openRequests = requests.filter((r) => r.stageIndex < 3).slice(0, 2);
  const pendingCount = reminders.filter((r) => !r.completed).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              <HardDrive size={12} /> Saved Locally
            </div>
            <h1 className="page-title">Notification Centre</h1>
            <p className="page-subtitle">
              Set personal civic reminders, track upcoming RSVP’d meetings, and monitor open requests.
            </p>
          </div>
          <button className="btn btn-accent" onClick={openNew}>
            <Plus size={17} /> Set Reminder
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="chips-scroll">
        {['All', 'Pending', 'Completed'].map((f) => (
          <button
            key={f}
            className={`chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
            {f === 'Pending' ? ` (${pendingCount})` : f === 'All' ? ` (${reminders.length})` : ''}
          </button>
        ))}
      </div>

      {/* Personal Reminders */}
      <div className="section-header" style={{ marginTop: 8 }}>
        <h2 className="section-title">My Reminders</h2>
      </div>

      {filteredReminders.length === 0 ? (
        <div className="empty-state" style={{ marginBottom: 20 }}>
          <Bell size={34} />
          <h3>No reminders here</h3>
          <p className="small">Set a reminder for a public hearing, vote, or ticket follow-up.</p>
          <button className="btn btn-accent btn-sm" onClick={openNew} style={{ marginTop: 10 }}>
            <Plus size={15} /> Add Reminder
          </button>
        </div>
      ) : (
        <div className="entry-list" style={{ marginBottom: 22 }}>
          {filteredReminders.map((rem) => (
            <div
              key={rem.id}
              className="card"
              style={{ opacity: rem.completed ? 0.65 : 1, transition: 'opacity 0.2s' }}
            >
              <div className="row-between" style={{ alignItems: 'flex-start', gap: 10 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
                  <button
                    type="button"
                    onClick={() => onToggleReminder(rem.id)}
                    aria-label={rem.completed ? 'Mark as pending' : 'Mark as complete'}
                    style={{
                      color: rem.completed ? 'var(--sage)' : 'var(--accent)',
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                  >
                    {rem.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="row-gap" style={{ marginBottom: 5 }}>
                      <span className={`badge ${rem.completed ? 'badge-sage' : 'badge-blue'}`}>
                        {rem.type}
                      </span>
                      {rem.completed && <span className="badge badge-neutral">Done</span>}
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.98rem',
                        color: 'var(--ink)',
                        textDecoration: rem.completed ? 'line-through' : 'none',
                        marginBottom: 4,
                      }}
                    >
                      {rem.title}
                    </div>
                    {rem.notes && (
                      <p className="small muted" style={{ margin: '0 0 8px', lineHeight: 1.45 }}>
                        {rem.notes}
                      </p>
                    )}
                    <div className="entry-meta">
                      <span>
                        <Calendar size={13} /> {formatDate(rem.date)}
                      </span>
                      <span>
                        <Clock size={13} /> {rem.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="row-gap" style={{ gap: 6 }}>
                  <button
                    className="icon-btn"
                    style={{ width: 32, height: 32 }}
                    aria-label="Edit reminder"
                    onClick={() => openEdit(rem)}
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    className="icon-btn"
                    style={{ width: 32, height: 32, color: 'var(--danger)' }}
                    aria-label="Delete reminder"
                    onClick={() => onDeleteReminder(rem.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upcoming Civic Activities */}
      <div className="section-header">
        <h2 className="section-title">Upcoming Activities</h2>
      </div>
      <div className="grid-2">
        {upcomingEvents.map((evt) => (
          <div
            key={evt.id}
            className="card card-interactive"
            onClick={() => onNavigate('explore')}
          >
            <div className="row-gap" style={{ marginBottom: 6 }}>
              <span className="badge badge-sage">RSVP Confirmed</span>
              <span className="badge badge-neutral">{evt.type}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>
              {evt.title}
            </div>
            <div className="small muted">
              <Flag size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              {formatDate(evt.date)} · {evt.time}
            </div>
          </div>
        ))}

        {openRequests.map((req) => (
          <div
            key={req.id}
            className="card card-interactive"
            onClick={() => onNavigate('services', 'requests')}
          >
            <div className="row-gap" style={{ marginBottom: 6 }}>
              <span className="badge badge-blue">{req.id}</span>
              <span className="badge badge-amber">Open Ticket</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>
              {req.title}
            </div>
            <div className="small muted">
              <Landmark size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              {req.department} · {req.location}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Reminder Modal */}
      {modalOpen && (
        <Modal
          title={editing ? 'Edit Reminder' : 'Set Civic Reminder'}
          onClose={() => setModalOpen(false)}
          footer={
            <>
              <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" form="reminder-form" className="btn btn-accent">
                {editing ? 'Save Changes' : 'Save Reminder'}
              </button>
            </>
          }
        >
          <form id="reminder-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="rem-title">
                Reminder Title *
              </label>
              <input
                id="rem-title"
                className="form-control"
                placeholder="e.g., Check streetlight ticket CIV-2026-1042"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="rem-date">
                  Date
                </label>
                <input
                  id="rem-date"
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="rem-time">
                  Time
                </label>
                <input
                  id="rem-time"
                  type="time"
                  className="form-control"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="rem-type">
                Category
              </label>
              <select
                id="rem-type"
                className="form-control"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                {REMINDER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="rem-notes">
                Notes (optional)
              </label>
              <textarea
                id="rem-notes"
                className="form-control"
                placeholder="Add details, meeting link, or ticket reference..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
