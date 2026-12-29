import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Plus,
  AlertCircle,
  Landmark,
  Calendar,
  ArrowRight,
  Pin,
  Clock,
  CheckCircle2,
  Flag,
  Search,
  Compass,
  BookOpen,
  Bookmark,
  Bike,
  Library,
  Trees,
  ShieldCheck,
  X,
} from 'lucide-react';
import { REQUEST_STAGES } from '../data/seedData';
import { EXPLORE_TOPICS } from '../data/exploreData';
import { CIVIC_EXAMPLES } from '../data/examplesData';
import { formatDate, formatShortDate } from '../utils/storage';
import { getCategoryBadgeClass, getStatusBadgeClass } from '../components/BadgeHelpers';
import { getTranslations } from '../utils/i18n';

const SEARCH_SUGGESTIONS = ['budget', 'streetlight', 'voting', 'bike lane', 'library', 'solar'];
const SEARCH_FILTERS = ['All', 'Guides', 'Examples', 'Services', 'Journal', 'Events', 'Requests'];

const FEATURED_TOPICS = [
  {
    id: 'topic-transit',
    title: 'Transit & Bike Lanes',
    desc: 'Protected cycling corridors, crosswalk safety & reduced fares.',
    tag: 'transit',
    icon: Bike,
    color: '#2578C9',
    bg: 'rgba(37, 120, 201, 0.12)',
    target: 'participate',
  },
  {
    id: 'topic-budget',
    title: 'Budget & Libraries',
    desc: 'City council hearings, Sunday hours & participatory funding.',
    tag: 'budget',
    icon: Library,
    color: '#0B2545',
    bg: 'rgba(11, 37, 69, 0.1)',
    target: 'journal',
  },
  {
    id: 'topic-parks',
    title: 'Parks & Climate',
    desc: 'Tree canopy grants, canal cleanups & neighborhood solar.',
    tag: 'parks',
    icon: Trees,
    color: '#1A7A6D',
    bg: 'rgba(26, 122, 109, 0.12)',
    target: 'participate',
  },
  {
    id: 'topic-safety',
    title: 'Neighborhood Safety',
    desc: 'Streetlight repairs, block watch & safer school crossings.',
    tag: 'lighting',
    icon: ShieldCheck,
    color: '#1E63B8',
    bg: 'rgba(30, 99, 184, 0.12)',
    target: 'services',
  },
];

export default function HomeView({
  state,
  t: propT,
  onNavigate,
  onOpenNewEntry,
  onOpenReportIssue,
  onSelectEntry,
  onToggleRsvp,
}) {
  const t = propT || getTranslations(state.lang || 'en');
  const { profile, entries, services, requests, events, polls } = state;
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState('All');

  const totalHours = entries.reduce((sum, e) => sum + (Number(e.hours) || 0), 0);
  const activeRequests = requests.filter((r) => r.stageIndex < REQUEST_STAGES.length - 1);
  const savedServicesCount = services.filter((s) => s.bookmarked).length;
  const pinnedEntriesCount = entries.filter((e) => e.pinned).length;
  const savedTopicsCount = (state.savedTopics || []).length;
  const savedTotal = savedServicesCount + pinnedEntriesCount + savedTopicsCount;
  const exploreTotal = events.length + polls.length;

  const recentEntries = [...entries]
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date))
    .slice(0, 3);

  const upcomingEvents = events.slice(0, 2);
  const firstName = (profile.name || 'Citizen').split(' ')[0];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const score = (title = '', body = '') => {
      const t = title.toLowerCase();
      const b = body.toLowerCase();
      if (t.startsWith(q)) return 3;
      if (t.includes(q)) return 2;
      if (b.includes(q)) return 1;
      return 0;
    };

    const items = [];

    EXPLORE_TOPICS.forEach((t) => {
      const s = score(t.title, `${t.summary} ${t.introduction || ''} ${t.category}`);
      if (s > 0) {
        items.push({
          uid: `guide-${t.id}`,
          kind: 'Guides',
          badgeClass: 'badge-blue',
          title: t.title,
          subtitle: t.category,
          score: s,
          onClick: () => onNavigate('explore', 'topics'),
        });
      }
    });

    CIVIC_EXAMPLES.forEach((ex) => {
      const s = score(ex.title, `${ex.summary} ${ex.problem} ${ex.category}`);
      if (s > 0) {
        items.push({
          uid: `example-${ex.id}`,
          kind: 'Examples',
          badgeClass: 'badge-amber',
          title: ex.title,
          subtitle: ex.category,
          score: s,
          onClick: () => onNavigate('explore', 'examples'),
        });
      }
    });

    services.forEach((svc) => {
      const s = score(svc.name, `${svc.summary} ${svc.department}`);
      if (s > 0) {
        items.push({
          uid: `svc-${svc.id}`,
          kind: 'Services',
          badgeClass: 'badge-primary',
          title: svc.name,
          subtitle: svc.department,
          score: s,
          onClick: () => onNavigate('services', 'directory'),
        });
      }
    });

    entries.forEach((e) => {
      const s = score(e.title, `${e.notes || ''} ${e.category} ${e.location || ''} ${(e.tags || []).join(' ')}`);
      if (s > 0) {
        items.push({
          uid: `entry-${e.id}`,
          kind: 'Journal',
          badgeClass: 'badge-sage',
          title: e.title,
          subtitle: `${e.category} · ${formatDate(e.date)}`,
          score: s,
          onClick: () => onSelectEntry(e),
        });
      }
    });

    events.forEach((evt) => {
      const s = score(evt.title, `${evt.description} ${evt.location} ${evt.host}`);
      if (s > 0) {
        items.push({
          uid: `evt-${evt.id}`,
          kind: 'Events',
          badgeClass: 'badge-accent',
          title: evt.title,
          subtitle: `${evt.date} · ${evt.location}`,
          score: s,
          onClick: () => onNavigate('explore', 'participate'),
        });
      }
    });

    requests.forEach((req) => {
      const s = score(req.title, `${req.id} ${req.department} ${req.location} ${req.notes || ''}`);
      if (s > 0) {
        items.push({
          uid: `req-${req.id}`,
          kind: 'Requests',
          badgeClass: 'badge-neutral',
          title: req.title,
          subtitle: `${req.id} · ${req.department}`,
          score: s,
          onClick: () => onNavigate('services', 'requests'),
        });
      }
    });

    items.sort((a, b) => b.score - a.score);
    return items;
  }, [searchQuery, entries, services, events, requests, onNavigate, onSelectEntry]);

  const filteredSearchResults = useMemo(() => {
    if (!searchResults) return null;
    if (searchFilter === 'All') return searchResults;
    return searchResults.filter((item) => item.kind === searchFilter);
  }, [searchResults, searchFilter]);

  return (
    <div>
      {/* Modern Welcome Hero + Search Bar */}
      <section className="hero-card">
        <div className="hero-top" style={{ marginBottom: 14 }}>
          <div>
            <div className="hero-ward">
              <MapPin size={13} />
              {profile.ward} · {profile.city}
            </div>
            <h1 className="hero-greeting">{t.home.welcomeBack}, {firstName}</h1>
            <p className="hero-desc">
              {t.home.heroDesc}
            </p>
          </div>
        </div>

        <div className="hero-search-wrap">
          <Search size={18} className="hero-search-icon" />
          <input
            type="text"
            className="hero-search-input"
            placeholder={t.home.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search all civic information"
          />
          {searchQuery && (
            <button
              type="button"
              className="hero-search-clear"
              onClick={() => {
                setSearchQuery('');
                setSearchFilter('All');
              }}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Search Suggestions */}
        {!searchQuery && (
          <div className="row-gap" style={{ marginTop: 10, position: 'relative', zIndex: 2 }}>
            <span style={{ fontSize: '0.73rem', color: 'rgba(230,242,255,0.78)', fontWeight: 600 }}>
              Try:
            </span>
            {SEARCH_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(term)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  fontSize: '0.73rem',
                  fontWeight: 600,
                  color: '#EBF5FF',
                  background: 'rgba(255,255,255,0.13)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                {term}
              </button>
            ))}
          </div>
        )}

        <div className="stats-strip" style={{ marginTop: 14 }}>
          <div className="stat-tile">
            <div className="stat-val">{entries.length}</div>
            <div className="stat-lbl">{t.home.statEntries}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-val">{totalHours.toFixed(1)}h</div>
            <div className="stat-lbl">{t.home.statHours}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-val">{activeRequests.length}</div>
            <div className="stat-lbl">{t.home.statRequests}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-val">{savedTotal}</div>
            <div className="stat-lbl">{t.home.statSaved}</div>
          </div>
        </div>
      </section>

      {/* Instant Global Search Results Panel */}
      {filteredSearchResults && (
        <div className="card" style={{ marginTop: 14 }}>
          <div className="row-between" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: '0.94rem' }}>
              {filteredSearchResults.length} result{filteredSearchResults.length === 1 ? '' : 's'} for "{searchQuery}"
            </span>
            <button
              className="link-btn"
              onClick={() => {
                setSearchQuery('');
                setSearchFilter('All');
              }}
            >
              Clear search
            </button>
          </div>

          <div className="chips-scroll" style={{ marginBottom: 10 }}>
            {SEARCH_FILTERS.map((f) => {
              const cnt =
                f === 'All'
                  ? searchResults.length
                  : searchResults.filter((i) => i.kind === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  className={`chip ${searchFilter === f ? 'active' : ''}`}
                  onClick={() => setSearchFilter(f)}
                >
                  {f} ({cnt})
                </button>
              );
            })}
          </div>

          {filteredSearchResults.length === 0 ? (
            <p className="small muted" style={{ margin: 0 }}>
              No matching civic records in "{searchFilter}". Try selecting All or another keyword.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {filteredSearchResults.slice(0, 10).map((item) => (
                <button
                  key={item.uid}
                  className="search-result-row"
                  onClick={item.onClick}
                >
                  <span className={`badge ${item.badgeClass}`}>{item.kind}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="search-result-title">{item.title}</div>
                    <div className="small muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.subtitle}
                    </div>
                  </div>
                  <ArrowRight size={14} className="muted" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Primary Dashboard Cards: Explore, Journal, Saved */}
      <div className="section-header">
        <h2 className="section-title">{t.home.quickAccess}</h2>
      </div>
      <div className="grid-3">
        <button
          className="card card-interactive trio-card"
          onClick={() => onNavigate('explore', 'topics')}
        >
          <div className="trio-icon" style={{ background: 'linear-gradient(135deg, #0b2545, #2578c9)' }}>
            <Compass size={22} color="#fff" />
          </div>
          <div className="trio-meta">
            <div className="trio-title">{t.home.exploreTitle}</div>
            <div className="trio-desc">
              {exploreTotal} events & polls open in {profile.city}
            </div>
          </div>
          <div className="trio-foot">
            <span>{t.home.exploreFoot}</span>
            <ArrowRight size={15} />
          </div>
        </button>

        <button
          className="card card-interactive trio-card"
          onClick={() => onNavigate('journal')}
        >
          <div className="trio-icon" style={{ background: 'linear-gradient(135deg, #165a9e, #5cb0f2)' }}>
            <BookOpen size={22} color="#fff" />
          </div>
          <div className="trio-meta">
            <div className="trio-title">{t.home.journalTitle}</div>
            <div className="trio-desc">
              {entries.length} entries · {totalHours.toFixed(1)} civic hrs logged
            </div>
          </div>
          <div className="trio-foot">
            <span>{t.home.journalFoot}</span>
            <ArrowRight size={15} />
          </div>
        </button>

        <button
          className="card card-interactive trio-card"
          onClick={() => onNavigate('saved')}
        >
          <div className="trio-icon" style={{ background: 'linear-gradient(135deg, #0f4c5c, #2578c9)' }}>
            <Bookmark size={22} color="#fff" />
          </div>
          <div className="trio-meta">
            <div className="trio-title">{t.home.savedTitle}</div>
            <div className="trio-desc">
              {savedTopicsCount} guides · {savedServicesCount} services · {pinnedEntriesCount} notes
            </div>
          </div>
          <div className="trio-foot">
            <span>{t.home.savedFoot}</span>
            <ArrowRight size={15} />
          </div>
        </button>
      </div>

      {/* Action Buttons Strip */}
      <div className="quick-grid">
        <button className="quick-tile" onClick={onOpenNewEntry}>
          <span className="quick-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Plus size={19} />
          </span>
          <div>
            <div className="quick-label">{t.home.logEntry}</div>
            <div className="quick-sub">{t.home.logEntrySub}</div>
          </div>
        </button>

        <button className="quick-tile" onClick={onOpenReportIssue}>
          <span className="quick-icon" style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}>
            <AlertCircle size={19} />
          </span>
          <div>
            <div className="quick-label">{t.cta.reportIssue}</div>
            <div className="quick-sub">{t.home.reportSub}</div>
          </div>
        </button>

        <button className="quick-tile" onClick={() => onNavigate('services', 'directory')}>
          <span className="quick-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}>
            <Landmark size={19} />
          </span>
          <div>
            <div className="quick-label">{t.home.govServices}</div>
            <div className="quick-sub">{t.home.govServicesSub}</div>
          </div>
        </button>

        <button className="quick-tile" onClick={() => onNavigate('explore', 'participate')}>
          <span className="quick-icon" style={{ background: 'var(--sage-soft)', color: 'var(--sage)' }}>
            <Calendar size={19} />
          </span>
          <div>
            <div className="quick-label">{t.home.events}</div>
            <div className="quick-sub">{t.home.eventsSub}</div>
          </div>
        </button>
      </div>

      {/* Featured Civic Participation Topics */}
      <div className="section-header">
        <h2 className="section-title">{t.home.featuredTopics}</h2>
        <button className="link-btn" onClick={() => onNavigate('explore', 'topics')}>
          {t.cta.exploreAll} <ArrowRight size={14} />
        </button>
      </div>
      <div className="grid-2">
        {FEATURED_TOPICS.map((topic) => {
          const Icon = topic.icon;
          return (
            <button
              key={topic.id}
              className="card card-interactive topic-card"
              onClick={() => onNavigate(topic.target)}
            >
              <div
                className="topic-icon"
                style={{ background: topic.bg, color: topic.color }}
              >
                <Icon size={22} />
              </div>
              <div style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 3, color: 'var(--ink)' }}>
                  {topic.title}
                </div>
                <div className="small muted" style={{ lineHeight: 1.4 }}>
                  {topic.desc}
                </div>
              </div>
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            </button>
          );
        })}
      </div>

      {/* Active Service Requests */}
      <div className="section-header">
        <h2 className="section-title">Active Service Requests</h2>
        <button className="link-btn" onClick={() => onNavigate('services', 'requests')}>
          Track all <ArrowRight size={14} />
        </button>
      </div>

      {activeRequests.length === 0 ? (
        <div className="card small muted">No open service requests right now. Everything looks resolved!</div>
      ) : (
        <div className="grid-2">
          {activeRequests.slice(0, 2).map((req) => (
            <div
              key={req.id}
              className="card card-interactive"
              onClick={() => onNavigate('services', 'requests')}
            >
              <div className="row-between" style={{ marginBottom: 6 }}>
                <span className="badge badge-blue">{req.id}</span>
                <span className="badge badge-neutral">{req.department}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>{req.title}</div>
              <div className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={13} /> {req.location}
              </div>
              <div className="timeline">
                {REQUEST_STAGES.map((stage, idx) => (
                  <div key={stage} className="timeline-step">
                    <div
                      className={`timeline-bar ${
                        idx < req.stageIndex ? 'done' : idx === req.stageIndex ? 'current' : ''
                      }`}
                    />
                    <span className={`timeline-label ${idx === req.stageIndex ? 'active' : ''}`}>
                      {stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent Journal Entries */}
      <div className="section-header">
        <h2 className="section-title">Recent Journal Entries</h2>
        <button className="link-btn" onClick={() => onNavigate('journal')}>
          View journal <ArrowRight size={14} />
        </button>
      </div>

      <div className="entry-list">
        {recentEntries.map((entry) => (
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
              {entry.pinned && (
                <span className="badge badge-neutral">
                  <Pin size={11} /> Pinned
                </span>
              )}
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
          </article>
        ))}
      </div>

      {/* Upcoming Civic Events */}
      <div className="section-header">
        <h2 className="section-title">{t.home.upcomingEvents}</h2>
        <button className="link-btn" onClick={() => onNavigate('explore', 'participate')}>
          {t.cta.seeAll} <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid-2">
        {upcomingEvents.map((evt) => {
          const d = formatShortDate(evt.date);
          return (
            <div key={evt.id} className="card event-card">
              <div className="date-badge">
                <span className="date-badge-month">{d.month}</span>
                <span className="date-badge-day">{d.day}</span>
              </div>
              <div className="event-body">
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <span className="badge badge-primary">{evt.type}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>{evt.title}</div>
                <div className="small muted" style={{ marginBottom: 10 }}>
                  {evt.time} · {evt.location}
                </div>
                <button
                  className={`btn btn-sm ${evt.rsvp ? 'btn-sage' : 'btn-outline'}`}
                  onClick={() => onToggleRsvp(evt.id)}
                >
                  {evt.rsvp ? (
                    <>
                      <CheckCircle2 size={14} /> Going
                    </>
                  ) : (
                    'RSVP'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
