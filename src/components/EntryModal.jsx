import React, { useState } from 'react';
import { JOURNAL_CATEGORIES, ENTRY_STATUSES, MOOD_OPTIONS } from '../data/seedData';
import { todayISO } from '../utils/storage';
import { Modal } from './BadgeHelpers';

export default function EntryModal({ initialEntry, onSave, onClose }) {
  const isEditing = Boolean(initialEntry?.id);
  const [title, setTitle] = useState(initialEntry?.title || '');
  const [category, setCategory] = useState(initialEntry?.category || JOURNAL_CATEGORIES[0]);
  const [date, setDate] = useState(initialEntry?.date || todayISO());
  const [location, setLocation] = useState(initialEntry?.location || '');
  const [agency, setAgency] = useState(initialEntry?.agency || '');
  const [status, setStatus] = useState(initialEntry?.status || 'Logged');
  const [hours, setHours] = useState(initialEntry?.hours ?? 1);
  const [mood, setMood] = useState(initialEntry?.mood || 'hopeful');
  const [tagsText, setTagsText] = useState(
    Array.isArray(initialEntry?.tags) ? initialEntry.tags.join(', ') : ''
  );
  const [notes, setNotes] = useState(initialEntry?.notes || '');
  const [actionItem, setActionItem] = useState(initialEntry?.actionItem || '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a title for your journal entry.');
      return;
    }
    const tags = tagsText
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/\s+/g, '-'))
      .filter(Boolean);

    onSave({
      id: initialEntry?.id || `entry-${Date.now()}`,
      title: title.trim(),
      category,
      date,
      location: location.trim() || 'Brookhaven',
      agency: agency.trim(),
      status,
      hours: Number(hours) || 0,
      mood,
      pinned: Boolean(initialEntry?.pinned),
      tags,
      notes: notes.trim(),
      actionItem: actionItem.trim(),
    });
  };

  return (
    <Modal
      title={isEditing ? 'Edit Journal Entry' : 'New Civic Journal Entry'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="entry-form" className="btn btn-accent">
            {isEditing ? 'Save Changes' : 'Save Entry'}
          </button>
        </>
      }
    >
      <form id="entry-form" onSubmit={handleSubmit}>
        {error && (
          <div
            style={{
              background: 'var(--danger-soft)',
              color: 'var(--danger)',
              padding: '9px 12px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              marginBottom: '12px',
            }}
          >
            {error}
          </div>
        )}

        <div className="form-group">
          <label className="form-label" htmlFor="entry-title">
            Entry Title *
          </label>
          <input
            id="entry-title"
            className="form-control"
            placeholder="e.g., Attended District 4 transit planning meeting"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            autoFocus
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="entry-category">
              Category
            </label>
            <select
              id="entry-category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {JOURNAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="entry-date">
              Date
            </label>
            <input
              id="entry-date"
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="entry-status">
              Status
            </label>
            <select
              id="entry-status"
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {ENTRY_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="entry-hours">
              Civic Hours
            </label>
            <input
              id="entry-hours"
              type="number"
              min="0"
              max="24"
              step="0.5"
              className="form-control"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="entry-location">
              Location / Ward
            </label>
            <input
              id="entry-location"
              className="form-control"
              placeholder="e.g., City Hall Room 204"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="entry-agency">
              Linked Agency (optional)
            </label>
            <input
              id="entry-agency"
              className="form-control"
              placeholder="e.g., Parks & Recreation"
              value={agency}
              onChange={(e) => setAgency(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Reflection / Civic Sentiment</label>
          <div className="mood-pills">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`mood-pill ${mood === m.id ? 'active' : ''}`}
                style={mood === m.id ? { background: m.color } : undefined}
                onClick={() => setMood(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="entry-notes">
            Description & Notes
          </label>
          <textarea
            id="entry-notes"
            className="form-control"
            placeholder="Describe what happened, who spoke, and what stood out..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="entry-action">
            Next Step / Follow-Up Reminder
          </label>
          <input
            id="entry-action"
            className="form-control"
            placeholder="e.g., Follow up with council member next week"
            value={actionItem}
            onChange={(e) => setActionItem(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="entry-tags">
            Tags (comma-separated)
          </label>
          <input
            id="entry-tags"
            className="form-control"
            placeholder="transit, budget, neighborhood"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
          />
        </div>
      </form>
    </Modal>
  );
}
