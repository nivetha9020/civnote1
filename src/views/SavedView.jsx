import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Search,
  Trash2,
  ArrowRight,
  Compass,
  Landmark,
  Pin,
  BookOpen,
  HardDrive,
} from 'lucide-react';
import { EXPLORE_TOPICS } from '../data/exploreData';
import { formatDate } from '../utils/storage';

const FILTER_OPTIONS = ['All', 'Civic Guides', 'Gov Services', 'Pinned Notes'];

export default function SavedView({
  state,
  onToggleSaveTopic,
  onToggleBookmarkService,
  onTogglePinEntry,
  onSelectEntry,
  onNavigate,
}) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const savedTopics = useMemo(
    () => EXPLORE_TOPICS.filter((t) => (state.savedTopics || []).includes(t.id)),
    [state.savedTopics]
  );

  const savedServices = useMemo(
    () => (state.services || []).filter((s) => s.bookmarked),
    [state.services]
  );

  const pinnedEntries = useMemo(
    () => (state.entries || []).filter((e) => e.pinned),
    [state.entries]
  );

  const totalSaved = savedTopics.length + savedServices.length + pinnedEntries.length;

  const allItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [
      ...savedTopics.map((t) => ({
        uid: `topic-${t.id}`,
        id: t.id,
        kind: 'Civic Guides',
        badge: t.category,
        badgeClass: 'badge-blue',
        title: t.title,
        desc: t.summary,
        meta: t.readTime,
        icon: Compass,
        onOpen: () => onNavigate('explore'),
        onRemove: () => onToggleSaveTopic(t.id),
      })),
      ...savedServices.map((s) => ({
        uid: `svc-${s.id}`,
        id: s.id,
        kind: 'Gov Services',
        badge: s.department,
        badgeClass: 'badge-primary',
        title: s.name,
        desc: s.summary,
        meta: s.processingTime,
        icon: Landmark,
        onOpen: () => onNavigate('services'),
        onRemove: () => onToggleBookmarkService(s.id),
      })),
      ...pinnedEntries.map((e) => ({
        uid: `entry-${e.id}`,
        id: e.id,
        kind: 'Pinned Notes',
        badge: e.category,
        badgeClass: 'badge-sage',
        title: e.title,
        desc: e.notes,
        meta: formatDate(e.date),
        icon: Pin,
        onOpen: () => onSelectEntry(e),
        onRemove: () => onTogglePinEntry(e.id),
      })),
    ];

    return list.filter((item) => {
      if (filter !== 'All' && item.kind !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.desc || '').toLowerCase().includes(q) ||
        (item.badge || '').toLowerCase().includes(q)
      );
    });
  }, [savedTopics, savedServices, pinnedEntries, filter, query, onNavigate, onSelectEntry, onToggleSaveTopic, onToggleBookmarkService, onTogglePinEntry]);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              <HardDrive size={12} /> Stored Locally
            </div>
            <h1 className="page-title">Saved Collections</h1>
            <p className="page-subtitle">
              All your bookmarked civic guides, government services, and pinned journal notes in one place.
            </p>
          </div>
          <span className="badge badge-blue" style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
            <Bookmark size={14} fill="currentColor" /> {totalSaved} saved
          </span>
        </div>
      </div>

      {/* Collection Summary Strip */}
      <div className="quick-grid" style={{ marginTop: 0, marginBottom: 16 }}>
        <button className="quick-tile" onClick={() => setFilter('All')}>
          <span className="quick-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <Bookmark size={18} />
          </span>
          <div>
            <div className="quick-label">{totalSaved} Total</div>
            <div className="quick-sub">All collections</div>
          </div>
        </button>

        <button className="quick-tile" onClick={() => setFilter('Civic Guides')}>
          <span className="quick-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}>
            <Compass size={18} />
          </span>
          <div>
            <div className="quick-label">{savedTopics.length} Guides</div>
            <div className="quick-sub">Civic topics</div>
          </div>
        </button>

        <button className="quick-tile" onClick={() => setFilter('Gov Services')}>
          <span className="quick-icon" style={{ background: 'var(--sky-soft)', color: 'var(--accent)' }}>
            <Landmark size={18} />
          </span>
          <div>
            <div className="quick-label">{savedServices.length} Services</div>
            <div className="quick-sub">Gov directory</div>
          </div>
        </button>

        <button className="quick-tile" onClick={() => setFilter('Pinned Notes')}>
          <span className="quick-icon" style={{ background: 'var(--sage-soft)', color: 'var(--sage)' }}>
            <Pin size={18} />
          </span>
          <div>
            <div className="quick-label">{pinnedEntries.length} Pinned</div>
            <div className="quick-sub">Journal notes</div>
          </div>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="search-row">
        <div className="search-box">
          <Search size={17} />
          <input
            className="search-input"
            placeholder="Search your saved collections..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="chips-scroll">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt}
            className={`chip ${filter === opt ? 'active' : ''}`}
            onClick={() => setFilter(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      {allItems.length === 0 ? (
        <div className="empty-state">
          <Bookmark size={34} />
          <h3>No saved items here yet</h3>
          <p className="small">
            Bookmark civic guides in Explore, save Government Services, or pin notes in your Journal.
          </p>
          <div className="row-gap" style={{ justifyContent: 'center', marginTop: 12 }}>
            <button className="btn btn-accent btn-sm" onClick={() => onNavigate('explore')}>
              <Compass size={14} /> Explore Topics
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate('services')}>
              <Landmark size={14} /> Gov Services
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate('journal')}>
              <BookOpen size={14} /> My Journal
            </button>
          </div>
        </div>
      ) : (
        <div className="grid-2">
          {allItems.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.uid} className="card service-card">
                <div>
                  <div className="row-between" style={{ marginBottom: 8 }}>
                    <div className="row-gap">
                      <span
                        className="topic-icon"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: 'var(--sky-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Icon size={16} />
                      </span>
                      <span className={`badge ${item.badgeClass}`}>{item.badge}</span>
                      <span className="badge badge-neutral">{item.kind}</span>
                    </div>
                    <button
                      className="icon-btn"
                      style={{ width: 32, height: 32, color: 'var(--danger)' }}
                      aria-label={`Remove ${item.title} from saved`}
                      onClick={item.onRemove}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <h3 className="entry-title" style={{ marginBottom: 5 }}>
                    {item.title}
                  </h3>
                  <p className="service-summary">{item.desc}</p>
                </div>

                <div className="service-footer">
                  <span>{item.meta}</span>
                  <button
                    className="link-btn"
                    style={{ fontSize: '0.8rem' }}
                    onClick={item.onOpen}
                  >
                    Open <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
