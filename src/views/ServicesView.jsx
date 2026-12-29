import React, { useMemo, useState } from 'react';
import {
  Search,
  Bookmark,
  Clock,
  Phone,
  Mail,
  MapPin,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  BookOpen,
  Landmark,
  Megaphone,
  Users,
  FileText,
  Calendar,
  Wrench,
  ShieldCheck,
  Bus,
  HeartPulse,
  Receipt,
} from 'lucide-react';
import { SERVICE_DEPARTMENTS, REQUEST_STAGES } from '../data/seedData';
import { formatDate, formatShortDate } from '../utils/storage';
import { Modal } from '../components/BadgeHelpers';

const DEPT_ICON_MAP = {
  Infrastructure: Wrench,
  Utilities: AlertCircle,
  Permits: FileText,
  'Civic Records': ClipboardList,
  'Public Safety': ShieldCheck,
  Transit: Bus,
  'Health & Benefits': HeartPulse,
  'Tax & Billing': Receipt,
};

export default function ServicesView({
  services,
  requests,
  events = [],
  checkedDocs,
  initialSubTab = 'directory',
  initialDept = 'All',
  onToggleBookmark,
  onToggleDocCheck,
  onOpenReportIssue,
  onAdvanceRequestStage,
  onLogRequestToJournal,
  onToggleRsvp,
  onLogEventToJournal,
}) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [activeCategory, setActiveCategory] = useState(null); // null | 'gov' | 'grievances' | 'meetings'
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState(initialDept);
  const [selectedService, setSelectedService] = useState(null);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (dept === 'Saved' && !s.bookmarked) return false;
      if (dept !== 'All' && dept !== 'Saved' && s.department !== dept) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
      );
    });
  }, [services, query, dept]);

  const activeCount = requests.filter((r) => r.stageIndex < REQUEST_STAGES.length - 1).length;

  const CATEGORY_SECTIONS = [
    {
      id: 'gov',
      title: 'Government Services',
      subtitle: 'Permits, vital records, voter registration, utilities, transit & tax billing.',
      icon: Landmark,
      gradient: 'linear-gradient(135deg, #0b2545 0%, #2578c9 100%)',
      stat: `${services.length} services`,
    },
    {
      id: 'grievances',
      title: 'Public Grievances & Civic Issues',
      subtitle: 'Report potholes, streetlight outages, water leaks & track municipal tickets.',
      icon: Megaphone,
      gradient: 'linear-gradient(135deg, #164b84 0%, #3d95ea 100%)',
      stat: `${activeCount} open tickets`,
    },
    {
      id: 'meetings',
      title: 'Public Meetings & Participation',
      subtitle: 'Town halls, budget workshops, public hearings & community volunteering.',
      icon: Users,
      gradient: 'linear-gradient(135deg, #0f4c5c 0%, #2578c9 100%)',
      stat: `${events.length} upcoming`,
    },
  ];

  const renderServiceCards = () => (
    <>
      <div className="search-row">
        <div className="search-box">
          <Search size={17} />
          <input
            className="search-input"
            placeholder="Search permits, utilities, records, transit..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="chips-scroll">
        {['All', 'Saved', ...SERVICE_DEPARTMENTS].map((d) => (
          <button
            key={d}
            className={`chip ${dept === d ? 'active' : ''}`}
            onClick={() => setDept(d)}
          >
            {d}
          </button>
        ))}
      </div>

      {filteredServices.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={34} />
          <h3>No services found</h3>
          <p className="small">Try another keyword or clear your department filter.</p>
        </div>
      ) : (
        <div className="grid-2">
          {filteredServices.map((svc) => {
            const DeptIcon = DEPT_ICON_MAP[svc.department] || Landmark;
            return (
              <div
                key={svc.id}
                className="card card-interactive service-card"
                onClick={() => setSelectedService(svc)}
              >
                <div>
                  <div className="service-head">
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
                        <DeptIcon size={17} />
                      </span>
                      <span className="badge badge-blue">{svc.department}</span>
                    </div>
                    <button
                      className="icon-btn"
                      style={{
                        width: 32,
                        height: 32,
                        color: svc.bookmarked ? 'var(--accent)' : 'var(--ink-muted)',
                        borderColor: svc.bookmarked ? 'var(--accent)' : 'var(--border)',
                      }}
                      aria-label={svc.bookmarked ? 'Remove bookmark' : 'Bookmark service'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(svc.id);
                      }}
                    >
                      <Bookmark size={14} fill={svc.bookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <h3 className="service-title">{svc.name}</h3>
                  <p className="service-summary">{svc.summary}</p>
                </div>

                <div className="service-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={13} /> {svc.processingTime}
                  </span>
                  <span
                    style={{
                      color: 'var(--accent)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    Details <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );

  const renderGrievanceCards = () => (
    <div className="entry-list">
      {requests.length === 0 ? (
        <div className="empty-state">
          <CheckCircle2 size={34} />
          <h3>No grievances or service requests yet</h3>
          <p className="small">Report a neighborhood issue to start tracking it here.</p>
          <button
            className="btn btn-accent btn-sm"
            onClick={() => onOpenReportIssue(null)}
            style={{ marginTop: 10 }}
          >
            Report Local Issue
          </button>
        </div>
      ) : (
        requests.map((req) => {
          const isResolved = req.stageIndex >= REQUEST_STAGES.length - 1;
          return (
            <div key={req.id} className="card">
              <div className="row-between" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
                <div className="row-gap">
                  <span className="badge badge-blue">{req.id}</span>
                  <span className="badge badge-neutral">{req.department}</span>
                  {req.priority !== 'Normal' && (
                    <span className="badge badge-accent">{req.priority}</span>
                  )}
                </div>
                <span className="small muted">{formatDate(req.dateSubmitted)}</span>
              </div>

              <h3 className="entry-title" style={{ marginBottom: 4 }}>
                {req.title}
              </h3>
              <div className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                <MapPin size={13} /> {req.location}
              </div>
              {req.notes && (
                <p className="small" style={{ color: 'var(--ink-secondary)', margin: '0 0 8px' }}>
                  {req.notes}
                </p>
              )}

              <div className="timeline">
                {REQUEST_STAGES.map((stage, idx) => (
                  <div key={stage} className="timeline-step">
                    <div
                      className={`timeline-bar ${
                        idx < req.stageIndex || isResolved
                          ? 'done'
                          : idx === req.stageIndex
                          ? 'current'
                          : ''
                      }`}
                    />
                    <span className={`timeline-label ${idx === req.stageIndex ? 'active' : ''}`}>
                      {stage}
                    </span>
                  </div>
                ))}
              </div>

              <div className="row-gap" style={{ marginTop: 12 }}>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => onLogRequestToJournal(req)}
                >
                  <BookOpen size={14} /> Log to Journal
                </button>
                {!isResolved ? (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onAdvanceRequestStage(req.id)}
                  >
                    Advance to "{REQUEST_STAGES[req.stageIndex + 1]}"
                  </button>
                ) : (
                  <span className="badge badge-sage">
                    <CheckCircle2 size={13} /> Completed
                  </span>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );

  const renderMeetingsCards = () => (
    <div className="entry-list">
      {events.map((evt) => {
        const d = formatShortDate(evt.date);
        return (
          <div key={evt.id} className="card event-card">
            <div className="date-badge">
              <span className="date-badge-month">{d.month}</span>
              <span className="date-badge-day">{d.day}</span>
            </div>
            <div className="event-body">
              <div className="row-between" style={{ marginBottom: 4, flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{evt.type}</span>
                <span className="small muted">{evt.host}</span>
              </div>
              <h3 className="entry-title" style={{ marginBottom: 4 }}>
                {evt.title}
              </h3>
              <p className="small" style={{ color: 'var(--ink-secondary)', margin: '0 0 8px', lineHeight: 1.45 }}>
                {evt.description}
              </p>
              <div className="entry-meta" style={{ marginBottom: 12 }}>
                <span>
                  <Calendar size={13} /> {evt.time}
                </span>
                <span>
                  <MapPin size={13} /> {evt.location}
                </span>
              </div>
              <div className="row-gap">
                {onToggleRsvp && (
                  <button
                    className={`btn btn-sm ${evt.rsvp ? 'btn-sage' : 'btn-accent'}`}
                    onClick={() => onToggleRsvp(evt.id)}
                  >
                    {evt.rsvp ? (
                      <>
                        <CheckCircle2 size={14} /> Going
                      </>
                    ) : (
                      'RSVP Now'
                    )}
                  </button>
                )}
                {onLogEventToJournal && (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => onLogEventToJournal(evt)}
                  >
                    <BookOpen size={14} /> Log to Journal
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  // Detailed Category Page View
  if (activeCategory) {
    const meta = CATEGORY_SECTIONS.find((c) => c.id === activeCategory);
    const CatIcon = meta.icon;
    return (
      <div>
        <button
          type="button"
          className="link-btn"
          style={{ marginBottom: 14 }}
          onClick={() => setActiveCategory(null)}
        >
          <ArrowLeft size={15} /> Back to All Categories
        </button>

        <section
          className="hero-card"
          style={{ background: meta.gradient, marginBottom: 20 }}
        >
          <div className="row-gap" style={{ alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', maxWidth: 640 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(255,255,255,0.18)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <CatIcon size={28} />
              </div>
              <div>
                <div className="hero-ward" style={{ marginBottom: 6 }}>
                  {meta.stat}
                </div>
                <h1 className="hero-greeting" style={{ fontSize: '1.5rem' }}>
                  {meta.title}
                </h1>
                <p className="hero-desc">{meta.subtitle}</p>
              </div>
            </div>
            {activeCategory === 'grievances' && (
              <button
                className="btn"
                style={{ background: '#fff', color: '#0B2545', fontWeight: 700 }}
                onClick={() => onOpenReportIssue(null)}
              >
                <AlertCircle size={16} /> Report New Issue
              </button>
            )}
          </div>
        </section>

        {activeCategory === 'gov' && renderServiceCards()}
        {activeCategory === 'grievances' && renderGrievanceCards()}
        {activeCategory === 'meetings' && renderMeetingsCards()}

        {selectedService && (
          <ServiceDetailModal
            service={selectedService}
            services={services}
            checkedDocs={checkedDocs}
            onClose={() => setSelectedService(null)}
            onToggleBookmark={onToggleBookmark}
            onToggleDocCheck={onToggleDocCheck}
            onStartRequest={(svc) => {
              setSelectedService(null);
              onOpenReportIssue(svc);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">Municipal Hub</div>
            <h1 className="page-title">Government Services</h1>
            <p className="page-subtitle">
              Explore city services, file public grievances, and join local public meetings.
            </p>
          </div>
          <button className="btn btn-accent" onClick={() => onOpenReportIssue(null)}>
            <AlertCircle size={17} /> Report Issue
          </button>
        </div>
      </div>

      {/* Category Overview Cards (open Detailed Category Pages) */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {CATEGORY_SECTIONS.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              className="card card-interactive trio-card"
              onClick={() => setActiveCategory(cat.id)}
            >
              <div className="trio-icon" style={{ background: cat.gradient }}>
                <Icon size={22} color="#fff" />
              </div>
              <div className="trio-meta">
                <span className="badge badge-blue" style={{ marginBottom: 6 }}>
                  {cat.stat}
                </span>
                <div className="trio-title">{cat.title}</div>
                <div className="trio-desc">{cat.subtitle}</div>
              </div>
              <div className="trio-foot">
                <span>Open category page</span>
                <ArrowRight size={15} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="segmented">
        <button
          className={`seg-btn ${subTab === 'directory' ? 'active' : ''}`}
          onClick={() => setSubTab('directory')}
        >
          All Services ({services.length})
        </button>
        <button
          className={`seg-btn ${subTab === 'requests' ? 'active' : ''}`}
          onClick={() => setSubTab('requests')}
        >
          Grievances & Requests ({activeCount} open)
        </button>
        <button
          className={`seg-btn ${subTab === 'meetings' ? 'active' : ''}`}
          onClick={() => setSubTab('meetings')}
        >
          Public Meetings ({events.length})
        </button>
      </div>

      {subTab === 'directory' && renderServiceCards()}
      {subTab === 'requests' && renderGrievanceCards()}
      {subTab === 'meetings' && renderMeetingsCards()}

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          services={services}
          checkedDocs={checkedDocs}
          onClose={() => setSelectedService(null)}
          onToggleBookmark={onToggleBookmark}
          onToggleDocCheck={onToggleDocCheck}
          onStartRequest={(svc) => {
            setSelectedService(null);
            onOpenReportIssue(svc);
          }}
        />
      )}
    </div>
  );
}

function ServiceDetailModal({
  service,
  services,
  checkedDocs,
  onClose,
  onToggleBookmark,
  onToggleDocCheck,
  onStartRequest,
}) {
  const isSaved = services.find((s) => s.id === service.id)?.bookmarked;
  return (
    <Modal
      title={service.name}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-outline" onClick={() => onToggleBookmark(service.id)}>
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save Service'}
          </button>
          <button className="btn btn-accent" onClick={() => onStartRequest(service)}>
            Start Request
          </button>
        </>
      }
    >
      <div className="row-gap" style={{ marginBottom: 12 }}>
        <span className="badge badge-blue">{service.department}</span>
        <span className="badge badge-neutral">{service.mode}</span>
        <span className="badge badge-sage">{service.fee}</span>
      </div>

      <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
        {service.summary}
      </p>

      <div className="info-kv" style={{ marginBottom: 16 }}>
        <div className="info-kv-row">
          <Clock size={15} />
          <span>Typical processing: {service.processingTime}</span>
        </div>
        <div className="info-kv-row">
          <Phone size={15} />
          <span>{service.phone}</span>
        </div>
        <div className="info-kv-row">
          <Mail size={15} />
          <span>{service.email}</span>
        </div>
        <div className="info-kv-row">
          <MapPin size={15} />
          <span>
            {service.address} · {service.hours}
          </span>
        </div>
      </div>

      <div className="form-label">Required Documents Checklist</div>
      <p className="small muted" style={{ margin: '2px 0 8px' }}>
        Check off items as you prepare your request (saved automatically).
      </p>
      <div className="checklist">
        {service.documents.map((doc, idx) => {
          const key = `${service.id}-${idx}`;
          const checked = Boolean(checkedDocs[key]);
          return (
            <button
              key={key}
              type="button"
              className={`check-item ${checked ? 'checked' : ''}`}
              style={{ textAlign: 'left', width: '100%' }}
              onClick={() => onToggleDocCheck(key)}
            >
              <span className="check-box">{checked ? '✓' : ''}</span>
              <span>{doc}</span>
            </button>
          );
        })}
      </div>

      <div className="form-label">How It Works</div>
      <ol className="steps-list">
        {service.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </Modal>
  );
}
