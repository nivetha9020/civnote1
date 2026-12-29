import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Calendar,
  MapPin,
  Clock,
  Pin,
  Building2,
  BookOpen,
  Flag,
  Pencil,
  Trash2,
  HardDrive,
} from 'lucide-react';
import { JOURNAL_CATEGORIES } from '../data/seedData';
import { formatDate } from '../utils/storage';
import { getCategoryBadgeClass, getStatusBadgeClass } from '../components/BadgeHelpers';

export default function JournalView({
  entries,
  onOpenNewEntry,
  onSelectEntry,
  onEditEntry,
  onDeleteEntry,
  onTogglePin,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => {
        if (category !== 'All' && e.category !== category) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          (e.notes || '').toLowerCase().includes(q) ||
          (e.location || '').toLowerCase().includes(q) ||
          (e.agency || '').toLowerCase().includes(q) ||
          (e.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return b.pinned ? 1 : -1;
        if (sortBy === 'oldest') return a.date.localeCompare(b.date);
        if (sortBy === 'hours') return (b.hours || 0) - (a.hours || 0);
        return b.date.localeCompare(a.date);
      });
  }, [entries, query, category, sortBy]);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              <HardDrive size={12} /> Saved Locally
            </div>
            <h1 className="page-title">My Civic Journal</h1>
            <p className="page-subtitle">
              Add, edit, and organize your civic entries — automatically saved to your device.
            </p>
          </div>
          <button className="btn btn-accent" onClick={onOpenNewEntry}>
            <Plus size={17} /> Add Entry
          </button>
        </div>
      </div>

      <div className="search-row">
        <div className="search-box">
          <Search size={17} />
          <input
            className="search-input"
            placeholder="Search entries, locations, agencies, tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="form-control"
          style={{ width: 'auto', minWidth: 120 }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort entries"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="hours">Most Hours</option>
        </select>
      </div>

      <div className="chips-scroll">
        {['All', ...JOURNAL_CATEGORIES].map((cat) => (
          <button
            key={cat}
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={34} />
          <h3>No matching journal entries</h3>
          <p className="small">Try adjusting your search or filter, or add a new civic note.</p>
          <button className="btn btn-accent btn-sm" onClick={onOpenNewEntry} style={{ marginTop: 10 }}>
            <Plus size={15} /> Create Entry
          </button>
        </div>
      ) : (
        <div className="entry-list">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="card card-interactive"
              onClick={() => onSelectEntry(entry)}
            >
              <div className="entry-card-top">
                <div className="entry-badges">
                  <span className={`badge ${getCategoryBadgeClass(entry.category)}`}>
                    {entry.category}
                  </span>
                  <span className={`badge ${getStatusBadgeClass(entry.status)}`}>
                    {entry.status}
                  </span>
                </div>
                <div className="row-gap" style={{ gap: 6 }}>
                  <button
                    className="icon-btn"
                    style={{
                      width: 32,
                      height: 32,
                      color: entry.pinned ? 'var(--accent)' : 'var(--ink-muted)',
                      borderColor: entry.pinned ? 'var(--accent)' : 'var(--border)',
                    }}
                    aria-label={entry.pinned ? 'Unpin entry' : 'Pin entry'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePin(entry.id);
                    }}
                  >
                    <Pin size={14} />
                  </button>
                  <button
                    className="icon-btn"
                    style={{ width: 32, height: 32 }}
                    aria-label="Edit entry"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditEntry(entry);
                    }}
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    className="icon-btn"
                    style={{ width: 32, height: 32, color: 'var(--danger)' }}
                    aria-label="Delete entry"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteEntry(entry.id);
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <h3 className="entry-title">{entry.title}</h3>
              <p className="entry-notes">{entry.notes}</p>

              <div className="entry-meta">
                <span>
                  <Calendar size={13} /> {formatDate(entry.date)}
                </span>
                <span>
                  <MapPin size={13} /> {entry.location}
                </span>
                {entry.agency && (
                  <span>
                    <Building2 size={13} /> {entry.agency}
                  </span>
                )}
                <span>
                  <Clock size={13} /> {entry.hours || 0}h
                </span>
              </div>

              {entry.actionItem && (
                <div className="entry-action-box">
                  <Flag size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{entry.actionItem}</span>
                </div>
              )}

              {entry.tags?.length > 0 && (
                <div className="tag-row">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
