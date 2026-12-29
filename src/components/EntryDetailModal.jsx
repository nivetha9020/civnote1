import React from 'react';
import {
  Calendar,
  MapPin,
  Building2,
  Clock,
  Pin,
  Pencil,
  Trash2,
  Flag,
} from 'lucide-react';
import { MOOD_OPTIONS, ENTRY_STATUSES } from '../data/seedData';
import { formatDate } from '../utils/storage';
import { Modal, getCategoryBadgeClass, getStatusBadgeClass } from './BadgeHelpers';

export default function EntryDetailModal({
  entry,
  onClose,
  onEdit,
  onDelete,
  onTogglePin,
  onUpdateStatus,
}) {
  if (!entry) return null;
  const moodObj = MOOD_OPTIONS.find((m) => m.id === entry.mood);

  return (
    <Modal
      title="Journal Entry"
      onClose={onClose}
      footer={
        <div className="row-between" style={{ width: '100%' }}>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(entry.id)}
          >
            <Trash2 size={15} /> Delete
          </button>
          <div className="row-gap">
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onTogglePin(entry.id)}
            >
              <Pin size={15} /> {entry.pinned ? 'Unpin' : 'Pin'}
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => onEdit(entry)}>
              <Pencil size={15} /> Edit
            </button>
          </div>
        </div>
      }
    >
      <div className="entry-badges" style={{ marginBottom: 10 }}>
        <span className={`badge ${getCategoryBadgeClass(entry.category)}`}>
          {entry.category}
        </span>
        <span className={`badge ${getStatusBadgeClass(entry.status)}`}>
          {entry.status}
        </span>
        {moodObj && (
          <span
            className="badge"
            style={{ background: `${moodObj.color}20`, color: moodObj.color }}
          >
            {moodObj.label}
          </span>
        )}
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.35rem',
          margin: '0 0 12px',
          lineHeight: 1.25,
        }}
      >
        {entry.title}
      </h3>

      <div className="info-kv" style={{ marginBottom: 16 }}>
        <div className="info-kv-row">
          <Calendar size={15} />
          <span>{formatDate(entry.date)}</span>
        </div>
        <div className="info-kv-row">
          <MapPin size={15} />
          <span>{entry.location}</span>
        </div>
        {entry.agency && (
          <div className="info-kv-row">
            <Building2 size={15} />
            <span>{entry.agency}</span>
          </div>
        )}
        <div className="info-kv-row">
          <Clock size={15} />
          <span>{entry.hours || 0} civic hours recorded</span>
        </div>
      </div>

      <div className="form-group">
        <div className="form-label">Notes & Reflections</div>
        <p
          style={{
            margin: 0,
            lineHeight: 1.65,
            fontSize: '0.94rem',
            color: 'var(--ink-secondary)',
            whiteSpace: 'pre-wrap',
          }}
        >
          {entry.notes || 'No additional notes recorded.'}
        </p>
      </div>

      {entry.actionItem && (
        <div className="entry-action-box" style={{ marginBottom: 16 }}>
          <Flag size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <strong>Next Step:</strong> {entry.actionItem}
          </div>
        </div>
      )}

      {entry.tags?.length > 0 && (
        <div className="tag-row" style={{ marginBottom: 16 }}>
          {entry.tags.map((t) => (
            <span key={t} className="tag-chip">
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="divider" />
      <div className="form-label" style={{ marginBottom: 8 }}>
        Quick Status Update
      </div>
      <div className="mood-pills">
        {ENTRY_STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className={`chip ${entry.status === s ? 'active' : ''}`}
            onClick={() => onUpdateStatus(entry.id, s)}
          >
            {s}
          </button>
        ))}
      </div>
    </Modal>
  );
}
