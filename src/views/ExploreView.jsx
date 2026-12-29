import React, { useMemo, useState } from 'react';
import {
  Search,
  Bookmark,
  Clock,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Landmark,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  FileCheck2,
  Link2,
  Lightbulb,
  AlertTriangle,
  Award,
} from 'lucide-react';
import { EXPLORE_CATEGORIES, EXPLORE_TOPICS } from '../data/exploreData';
import { CIVIC_EXAMPLES } from '../data/examplesData';
import ParticipateView from './ParticipateView';
import CivicStepper from '../components/CivicStepper';

function TopicIllustration({ type }) {
  const palettes = {
    budget: ['#0B2545', '#2578C9'],
    voting: ['#103B66', '#3D95EA'],
    transit: ['#0B2545', '#1E63B8'],
    parks: ['#0F4C5C', '#2578C9'],
    solar: ['#134A87', '#5CB0F2'],
    records: ['#0D2E54', '#3182CE'],
  };
  const [c1, c2] = palettes[type] || palettes.budget;

  return (
    <svg viewBox="0 0 320 148" className="onboarding-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`tg-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="320" height="148" fill={`url(#tg-${type})`} />
      <circle cx="278" cy="28" r="52" fill="#9ED5FF" opacity="0.22" />
      <circle cx="38" cy="132" r="46" fill="#FFFFFF" opacity="0.1" />

      {type === 'budget' && (
        <>
          <rect x="64" y="88" width="28" height="36" rx="6" fill="#9ED5FF" />
          <rect x="104" y="64" width="28" height="60" rx="6" fill="#FFFFFF" />
          <rect x="144" y="42" width="28" height="82" rx="6" fill="#5CB0F2" />
          <rect x="184" y="72" width="28" height="52" rx="6" fill="#E6F2FF" />
          <rect x="224" y="52" width="28" height="72" rx="6" fill="#FFFFFF" />
        </>
      )}
      {type === 'voting' && (
        <>
          <rect x="96" y="34" width="128" height="88" rx="14" fill="#FFFFFF" />
          <rect x="118" y="54" width="84" height="10" rx="5" fill="#D6E8FA" />
          <rect x="118" y="74" width="16" height="16" rx="5" fill="#2578C9" />
          <path d="M122 82l3 3 5-6" stroke="#FFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <rect x="142" y="78" width="56" height="8" rx="4" fill="#0B2545" />
          <rect x="118" y="98" width="84" height="8" rx="4" fill="#C7DDF4" />
        </>
      )}
      {type === 'transit' && (
        <>
          <rect x="34" y="102" width="252" height="14" rx="7" fill="#FFFFFF" opacity="0.28" />
          <circle cx="112" cy="92" r="22" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="204" cy="92" r="22" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M112 92l26-34h40l26 34M138 58l14 34h26" stroke="#9ED5FF" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="152" cy="40" r="9" fill="#FFFFFF" />
        </>
      )}
      {type === 'parks' && (
        <>
          <rect x="150" y="88" width="12" height="36" rx="5" fill="#FFFFFF" />
          <circle cx="156" cy="64" r="32" fill="#9ED5FF" />
          <circle cx="118" cy="78" r="22" fill="#FFFFFF" opacity="0.88" />
          <circle cx="196" cy="78" r="22" fill="#5CB0F2" opacity="0.9" />
          <rect x="64" y="116" width="192" height="10" rx="5" fill="#E6F2FF" opacity="0.55" />
        </>
      )}
      {type === 'solar' && (
        <>
          <circle cx="160" cy="48" r="20" fill="#FFFFFF" />
          <rect x="78" y="86" width="164" height="38" rx="8" fill="#E6F2FF" transform="skewX(-12) translate(16 0)" />
          <line x1="126" y1="86" x2="118" y2="124" stroke="#0B2545" strokeWidth="3" opacity="0.35" />
          <line x1="168" y1="86" x2="160" y2="124" stroke="#0B2545" strokeWidth="3" opacity="0.35" />
          <line x1="210" y1="86" x2="202" y2="124" stroke="#0B2545" strokeWidth="3" opacity="0.35" />
        </>
      )}
      {type === 'records' && (
        <>
          <rect x="88" y="34" width="112" height="90" rx="12" fill="#FFFFFF" />
          <rect x="118" y="24" width="112" height="90" rx="12" fill="#E6F2FF" opacity="0.95" />
          <rect x="136" y="46" width="68" height="9" rx="4.5" fill="#0B2545" />
          <rect x="136" y="64" width="76" height="7" rx="3.5" fill="#9BC4EB" />
          <rect x="136" y="78" width="60" height="7" rx="3.5" fill="#9BC4EB" />
          <circle cx="206" cy="96" r="14" fill="#2578C9" />
          <path d="M201 96l3.5 3.5 6.5-7" stroke="#FFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function ExampleIllustration({ type }) {
  const palettes = {
    crosswalk: ['#0B2545', '#2578C9'],
    library: ['#103B66', '#3D95EA'],
    drain: ['#0F4C5C', '#2578C9'],
    bike: ['#0B2545', '#1E63B8'],
  };
  const [c1, c2] = palettes[type] || palettes.crosswalk;

  return (
    <svg viewBox="0 0 320 140" className="onboarding-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`exg-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill={`url(#exg-${type})`} />
      <circle cx="272" cy="30" r="46" fill="#9ED5FF" opacity="0.22" />

      {type === 'crosswalk' && (
        <>
          <rect x="44" y="102" width="232" height="14" rx="5" fill="#FFFFFF" opacity="0.18" />
          <rect x="64" y="104" width="26" height="10" rx="3" fill="#FFFFFF" />
          <rect x="108" y="104" width="26" height="10" rx="3" fill="#FFFFFF" />
          <rect x="152" y="104" width="26" height="10" rx="3" fill="#FFFFFF" />
          <rect x="196" y="104" width="26" height="10" rx="3" fill="#FFFFFF" />
          <rect x="154" y="28" width="10" height="72" rx="4" fill="#E6F2FF" />
          <circle cx="159" cy="26" r="14" fill="#9ED5FF" opacity="0.45" />
          <circle cx="159" cy="26" r="7" fill="#FFFFFF" />
          <polygon points="159,36 108,104 210,104" fill="#9ED5FF" opacity="0.18" />
        </>
      )}
      {type === 'library' && (
        <>
          <rect x="76" y="96" width="168" height="12" rx="5" fill="#FFFFFF" />
          <rect x="88" y="54" width="22" height="42" rx="4" fill="#9ED5FF" />
          <rect x="116" y="42" width="22" height="54" rx="4" fill="#FFFFFF" />
          <rect x="144" y="58" width="22" height="38" rx="4" fill="#5CB0F2" />
          <rect x="172" y="48" width="22" height="48" rx="4" fill="#E6F2FF" />
          <rect x="200" y="62" width="22" height="34" rx="4" fill="#FFFFFF" />
        </>
      )}
      {type === 'drain' && (
        <>
          <path d="M40 94 Q100 72 160 94 T280 94" stroke="#9ED5FF" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.85" />
          <rect x="112" y="58" width="96" height="14" rx="7" fill="#FFFFFF" />
          <rect x="124" y="76" width="12" height="22" rx="4" fill="#E6F2FF" />
          <rect x="154" y="76" width="12" height="22" rx="4" fill="#E6F2FF" />
          <rect x="184" y="76" width="12" height="22" rx="4" fill="#E6F2FF" />
          <circle cx="96" cy="40" r="8" fill="#5CB0F2" />
          <circle cx="160" cy="30" r="10" fill="#FFFFFF" opacity="0.9" />
          <circle cx="222" cy="42" r="7" fill="#9ED5FF" />
        </>
      )}
      {type === 'bike' && (
        <>
          <rect x="34" y="96" width="252" height="12" rx="6" fill="#FFFFFF" opacity="0.24" />
          <rect x="52" y="98" width="44" height="8" rx="4" fill="#9ED5FF" />
          <rect x="138" y="98" width="44" height="8" rx="4" fill="#9ED5FF" />
          <rect x="224" y="98" width="44" height="8" rx="4" fill="#9ED5FF" />
          <circle cx="114" cy="76" r="18" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="196" cy="76" r="18" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M114 76l24-28h36l22 28M138 48l12 28h24" stroke="#9ED5FF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export default function ExploreView({
  initialSection = 'topics',
  savedTopicIds = [],
  checkedRequirements = {},
  onToggleRequirement,
  onResetTopicChecklist,
  onToggleSaveTopic,
  onLogTopicToJournal,
  onNavigate,
  events,
  polls,
  reps,
  onToggleRsvp,
  onVotePoll,
  onLogEventToJournal,
  onLogRepMessage,
}) {
  const [section, setSection] = useState(initialSection); // 'topics' | 'examples' | 'participate'
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [activeExampleId, setActiveExampleId] = useState(null);

  const activeTopic = EXPLORE_TOPICS.find((t) => t.id === activeTopicId) || null;
  const activeExample = CIVIC_EXAMPLES.find((e) => e.id === activeExampleId) || null;

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPLORE_TOPICS.filter((t) => {
      const isSaved = savedTopicIds.includes(t.id);
      if (category === 'Saved' && !isSaved) return false;
      if (category !== 'All' && category !== 'Saved' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, savedTopicIds]);

  // Detailed Illustrative Example Page
  if (activeExample) {
    return (
      <div>
        <button
          type="button"
          className="link-btn"
          style={{ marginBottom: 14 }}
          onClick={() => setActiveExampleId(null)}
        >
          <ArrowLeft size={15} /> Back to Examples
        </button>

        <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 16 }}>
          <ExampleIllustration type={activeExample.illustration} />
          <div style={{ padding: 22 }}>
            <div className="row-gap" style={{ marginBottom: 10 }}>
              <span className="badge badge-blue">{activeExample.category}</span>
              <span className="badge badge-neutral">
                <Clock size={12} /> Typical timeline: {activeExample.duration}
              </span>
            </div>

            <h1 className="page-title" style={{ marginBottom: 12 }}>
              {activeExample.title}
            </h1>
            <p style={{ margin: '0 0 18px', fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
              {activeExample.summary}
            </p>

            {/* The Problem */}
            <div
              className="info-kv"
              style={{
                marginBottom: 16,
                borderLeft: '4px solid var(--amber)',
                background: 'var(--amber-soft)',
              }}
            >
              <div className="row-gap" style={{ color: 'var(--amber)', fontWeight: 700, fontSize: '0.92rem' }}>
                <AlertTriangle size={17} /> The Problem
              </div>
              <p className="small" style={{ margin: 0, lineHeight: 1.6, color: 'var(--ink)' }}>
                {activeExample.problem}
              </p>
              <div className="small muted">
                <strong>Who is affected:</strong> {activeExample.whoIsAffected}
              </div>
            </div>

            {/* Possible Actions */}
            <h3 className="section-title" style={{ marginBottom: 10 }}>
              Possible Citizen Actions
            </h3>
            <div className="checklist" style={{ marginBottom: 18 }}>
              {activeExample.actions.map((act, idx) => (
                <div
                  key={idx}
                  className="info-kv"
                  style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #0b2545, #2578c9)',
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--ink)', marginBottom: 3 }}>
                      {act.title}
                    </div>
                    <div className="small muted" style={{ lineHeight: 1.5 }}>
                      {act.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sample Outcome */}
            <div
              className="info-kv"
              style={{
                marginBottom: 20,
                borderLeft: '4px solid var(--sage)',
                background: 'var(--sage-soft)',
              }}
            >
              <div className="row-gap" style={{ color: 'var(--sage)', fontWeight: 700, fontSize: '0.92rem' }}>
                <Award size={17} /> Sample Outcome
              </div>
              <p className="small" style={{ margin: 0, lineHeight: 1.6, color: 'var(--ink)' }}>
                {activeExample.outcome}
              </p>
            </div>

            <div className="row-gap">
              <button
                className="btn btn-accent"
                onClick={() =>
                  onLogTopicToJournal({
                    title: activeExample.title,
                    category: activeExample.category,
                    summary: activeExample.problem,
                    actions: activeExample.actions.map((a) => a.title),
                  })
                }
              >
                <BookOpen size={16} /> Log Scenario to Journal
              </button>
              <button
                className="btn btn-outline"
                onClick={() => onNavigate('services')}
              >
                <Landmark size={16} /> Go to Gov Services
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Detailed Civic Information Page
  if (activeTopic) {
    const isSaved = savedTopicIds.includes(activeTopic.id);
    const relatedTopics = (activeTopic.relatedIds || [])
      .map((id) => EXPLORE_TOPICS.find((t) => t.id === id))
      .filter(Boolean);

    const eligItems = activeTopic.eligibility || [];
    const reqItems = activeTopic.requirements || [];
    const actItems = activeTopic.actions || [];
    const allKeys = [
      ...eligItems.map((_, i) => `${activeTopic.id}-elig-${i}`),
      ...reqItems.map((_, i) => `${activeTopic.id}-req-${i}`),
      ...actItems.map((_, i) => `${activeTopic.id}-act-${i}`),
    ];
    const completedCount = allKeys.filter((k) => Boolean(checkedRequirements[k])).length;
    const totalCount = allKeys.length;
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return (
      <div>
        <button
          type="button"
          className="link-btn"
          style={{ marginBottom: 14 }}
          onClick={() => setActiveTopicId(null)}
        >
          <ArrowLeft size={15} /> Back to Explore
        </button>

        <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 16 }}>
          <TopicIllustration type={activeTopic.illustration} />
          <div style={{ padding: 22 }}>
            <div className="row-between" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
              <div className="row-gap">
                <span className="badge badge-blue">{activeTopic.category}</span>
                <span className="small muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={13} /> {activeTopic.readTime}
                </span>
              </div>
              <button
                className={`btn btn-sm ${isSaved ? 'btn-accent' : 'btn-outline'}`}
                onClick={() => onToggleSaveTopic(activeTopic.id)}
              >
                <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            <h1 className="page-title" style={{ marginBottom: 12 }}>
              {activeTopic.title}
            </h1>

            <div className="form-label">Introduction</div>
            <p style={{ margin: '0 0 18px', fontSize: '0.96rem', lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
              {activeTopic.introduction || activeTopic.summary}
            </p>

            <div className="entry-action-box" style={{ marginBottom: 20 }}>
              <Sparkles size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Importance & Impact:</strong> {activeTopic.whyItMatters}
              </div>
            </div>

            {/* Step-by-Step Civic Guidance */}
            <CivicStepper key={activeTopic.id} topic={activeTopic} />

            {/* Tracked Requirements & Eligibility Progress Section */}
            <div className="info-kv" style={{ marginBottom: 20, padding: 16 }}>
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.02rem', color: 'var(--ink)' }}>
                    Requirements & Eligibility Tracker
                  </div>
                  <div className="small muted">
                    Progress is saved automatically to your device.
                  </div>
                </div>
                <div className="row-gap">
                  <span className={`badge ${progressPct === 100 ? 'badge-sage' : 'badge-blue'}`}>
                    {completedCount} of {totalCount} completed ({progressPct}%)
                  </span>
                  {completedCount > 0 && (
                    <button
                      type="button"
                      className="link-btn"
                      style={{ fontSize: '0.78rem' }}
                      onClick={() => onResetTopicChecklist(activeTopic.id)}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
              <div className="bar-track" style={{ marginTop: 8, height: 10 }}>
                <div className="bar-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <div className="grid-2" style={{ marginTop: 14 }}>
                <div>
                  <div className="row-gap" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                    <ShieldCheck size={16} /> Eligibility Criteria
                  </div>
                  <div className="checklist" style={{ margin: 0 }}>
                    {eligItems.map((item, idx) => {
                      const key = `${activeTopic.id}-elig-${idx}`;
                      const checked = Boolean(checkedRequirements[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          className={`check-item ${checked ? 'checked' : ''}`}
                          style={{ textAlign: 'left', width: '100%' }}
                          onClick={() => onToggleRequirement(key)}
                        >
                          <span className="check-box">{checked ? '✓' : ''}</span>
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="row-gap" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 8 }}>
                    <FileCheck2 size={16} /> Necessary Documents
                  </div>
                  <div className="checklist" style={{ margin: 0 }}>
                    {reqItems.map((item, idx) => {
                      const key = `${activeTopic.id}-req-${idx}`;
                      const checked = Boolean(checkedRequirements[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          className={`check-item ${checked ? 'checked' : ''}`}
                          style={{ textAlign: 'left', width: '100%' }}
                          onClick={() => onToggleRequirement(key)}
                        >
                          <span className="check-box">{checked ? '✓' : ''}</span>
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <h3 className="section-title" style={{ marginBottom: 10 }}>
              Key Takeaways
            </h3>
            <ul className="steps-list" style={{ marginBottom: 20 }}>
              {activeTopic.keyPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>

            <h3 className="section-title" style={{ marginBottom: 10 }}>
              Action Checklist
            </h3>
            <div className="checklist" style={{ marginBottom: 20 }}>
              {actItems.map((act, idx) => {
                const key = `${activeTopic.id}-act-${idx}`;
                const checked = Boolean(checkedRequirements[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    className={`check-item ${checked ? 'checked' : ''}`}
                    style={{ textAlign: 'left', width: '100%' }}
                    onClick={() => onToggleRequirement(key)}
                  >
                    <span className="check-box">{checked ? '✓' : ''}</span>
                    <span>{act}</span>
                  </button>
                );
              })}
            </div>

            {/* Official Government References */}
            {activeTopic.references?.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h3 className="section-title" style={{ marginBottom: 10 }}>
                  Official Government References
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activeTopic.references.map((ref) => (
                    <a
                      key={ref.label}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="search-result-row"
                    >
                      <Link2 size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="search-result-title">{ref.label}</div>
                        <div className="small muted">{ref.agency}</div>
                      </div>
                      <ExternalLink size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="row-gap">
              <button
                className="btn btn-accent"
                onClick={() => onLogTopicToJournal(activeTopic)}
              >
                <BookOpen size={16} /> Log Action to Journal
              </button>
              <button
                className="btn btn-outline"
                onClick={() => onNavigate(activeTopic.relatedTab || 'services')}
              >
                <Landmark size={16} /> Explore Related Section
              </button>
            </div>
          </div>
        </div>

        {/* Related Topics */}
        {relatedTopics.length > 0 && (
          <div>
            <div className="section-header" style={{ marginTop: 18 }}>
              <h2 className="section-title">Related Civic Topics</h2>
            </div>
            <div className="grid-2">
              {relatedTopics.map((rel) => {
                const relSaved = savedTopicIds.includes(rel.id);
                return (
                  <article
                    key={rel.id}
                    className="card card-interactive"
                    style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                    onClick={() => {
                      setActiveTopicId(rel.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <div>
                      <div className="row-between" style={{ marginBottom: 8 }}>
                        <span className="badge badge-blue">{rel.category}</span>
                        <button
                          className="icon-btn"
                          style={{
                            width: 30,
                            height: 30,
                            color: relSaved ? 'var(--accent)' : 'var(--ink-muted)',
                            borderColor: relSaved ? 'var(--accent)' : 'var(--border)',
                          }}
                          aria-label={relSaved ? 'Remove bookmark' : 'Bookmark topic'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaveTopic(rel.id);
                          }}
                        >
                          <Bookmark size={13} fill={relSaved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <h3 className="entry-title" style={{ marginBottom: 5 }}>
                        {rel.title}
                      </h3>
                      <p className="small muted" style={{ margin: '0 0 10px', lineHeight: 1.45 }}>
                        {rel.summary}
                      </p>
                    </div>
                    <div className="trio-foot">
                      <span>Read guide</span>
                      <ArrowRight size={14} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-eyebrow">Civic Knowledge & Action</div>
        <h1 className="page-title">Explore Civic Life</h1>
        <p className="page-subtitle">
          Discover illustrated guides, bookmark topics, RSVP to events, vote in polls, and contact representatives.
        </p>
      </div>

      <div className="segmented">
        <button
          className={`seg-btn ${section === 'topics' ? 'active' : ''}`}
          onClick={() => setSection('topics')}
        >
          <Compass size={15} /> Civic Guides ({EXPLORE_TOPICS.length})
        </button>
        <button
          className={`seg-btn ${section === 'examples' ? 'active' : ''}`}
          onClick={() => setSection('examples')}
        >
          <Lightbulb size={15} /> Examples ({CIVIC_EXAMPLES.length})
        </button>
        <button
          className={`seg-btn ${section === 'participate' ? 'active' : ''}`}
          onClick={() => setSection('participate')}
        >
          <CheckCircle2 size={15} /> Events, Polls & Reps
        </button>
      </div>

      {section === 'examples' && (
        <div className="grid-2">
          {CIVIC_EXAMPLES.map((ex) => (
            <article
              key={ex.id}
              className="card card-interactive"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              onClick={() => setActiveExampleId(ex.id)}
            >
              <ExampleIllustration type={ex.illustration} />
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div className="row-between" style={{ marginBottom: 8 }}>
                  <span className="badge badge-blue">{ex.category}</span>
                  <span className="small muted">{ex.duration}</span>
                </div>
                <h3 className="entry-title" style={{ marginBottom: 6 }}>
                  {ex.title}
                </h3>
                <p className="service-summary" style={{ flex: 1 }}>
                  {ex.summary}
                </p>
                <div className="service-footer">
                  <span>{ex.actions.length} action steps</span>
                  <span
                    style={{
                      color: 'var(--accent)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    View scenario <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {section === 'topics' && (
        <>
          <div className="search-row">
            <div className="search-box">
              <Search size={17} />
              <input
                className="search-input"
                placeholder="Search civic topics, rights, budgets, volunteering..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="chips-scroll">
            {['All', 'Saved', ...EXPLORE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                className={`chip ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'Saved' ? `Saved (${savedTopicIds.length})` : cat}
              </button>
            ))}
          </div>

          {filteredTopics.length === 0 ? (
            <div className="empty-state">
              <Compass size={34} />
              <h3>No matching civic topics</h3>
              <p className="small">Try another keyword or clear your category filter.</p>
            </div>
          ) : (
            <div className="grid-2">
              {filteredTopics.map((topic) => {
                const isSaved = savedTopicIds.includes(topic.id);
                return (
                  <article
                    key={topic.id}
                    className="card card-interactive"
                    style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                    onClick={() => setActiveTopicId(topic.id)}
                  >
                    <TopicIllustration type={topic.illustration} />
                    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div className="row-between" style={{ marginBottom: 8 }}>
                        <span className="badge badge-blue">{topic.category}</span>
                        <button
                          className="icon-btn"
                          style={{
                            width: 32,
                            height: 32,
                            color: isSaved ? 'var(--accent)' : 'var(--ink-muted)',
                            borderColor: isSaved ? 'var(--accent)' : 'var(--border)',
                          }}
                          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark topic'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaveTopic(topic.id);
                          }}
                        >
                          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <h3 className="entry-title" style={{ marginBottom: 6 }}>
                        {topic.title}
                      </h3>
                      <p className="service-summary" style={{ flex: 1 }}>
                        {topic.summary}
                      </p>
                      <div className="service-footer">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <Clock size={13} /> {topic.readTime}
                        </span>
                        <span
                          style={{
                            color: 'var(--accent)',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          Read guide <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {section === 'participate' && (
        <ParticipateView
          events={events}
          polls={polls}
          reps={reps}
          onToggleRsvp={onToggleRsvp}
          onVotePoll={onVotePoll}
          onLogEventToJournal={onLogEventToJournal}
          onLogRepMessage={onLogRepMessage}
        />
      )}
    </div>
  );
}
