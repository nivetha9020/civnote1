import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, ScrollText } from 'lucide-react';

function JournalIllustration() {
  return (
    <svg viewBox="0 0 320 190" className="onboarding-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ob-bg-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B2545" />
          <stop offset="100%" stopColor="#2578C9" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" rx="20" fill="url(#ob-bg-1)" />
      <circle cx="272" cy="36" r="46" fill="#5CB0F2" opacity="0.24" />
      <circle cx="42" cy="160" r="52" fill="#87CEFA" opacity="0.16" />

      {/* Main Journal Card */}
      <rect x="64" y="28" width="166" height="134" rx="14" fill="#FFFFFF" />
      <rect x="64" y="28" width="16" height="134" rx="8" fill="#D8E9FA" />
      <rect x="92" y="48" width="84" height="10" rx="5" fill="#0B2545" />
      <rect x="92" y="68" width="120" height="7" rx="3.5" fill="#C7DDF4" />
      <rect x="92" y="82" width="102" height="7" rx="3.5" fill="#C7DDF4" />

      {/* Checklist rows */}
      <rect x="92" y="102" width="14" height="14" rx="4" fill="#2578C9" />
      <path d="M95.5 109l2.5 2.5 4.5-5" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="114" y="105" width="76" height="8" rx="4" fill="#0B2545" opacity="0.78" />

      <rect x="92" y="124" width="14" height="14" rx="4" fill="#5CB0F2" />
      <path d="M95.5 131l2.5 2.5 4.5-5" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="114" y="127" width="60" height="8" rx="4" fill="#9BC4EB" />

      {/* Floating badge */}
      <rect x="196" y="46" width="84" height="36" rx="12" fill="#EBF5FF" />
      <circle cx="215" cy="64" r="9" fill="#2578C9" />
      <path d="M211.5 64l2.4 2.4 4.6-4.8" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="230" y="59" width="38" height="10" rx="5" fill="#0B2545" opacity="0.85" />

      {/* Floating Pen */}
      <g transform="translate(232 106) rotate(-32)">
        <rect x="0" y="0" width="16" height="52" rx="5" fill="#5CB0F2" />
        <rect x="0" y="0" width="16" height="12" rx="4" fill="#FFFFFF" />
        <polygon points="0,52 16,52 8,66" fill="#FFFFFF" />
        <polygon points="5.5,61 10.5,61 8,66" fill="#0B2545" />
      </g>
    </svg>
  );
}

function ServicesIllustration() {
  return (
    <svg viewBox="0 0 320 190" className="onboarding-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ob-bg-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#103B66" />
          <stop offset="100%" stopColor="#3D95EA" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" rx="20" fill="url(#ob-bg-2)" />
      <circle cx="52" cy="36" r="44" fill="#9ED5FF" opacity="0.22" />
      <circle cx="282" cy="158" r="56" fill="#FFFFFF" opacity="0.1" />

      {/* Civic Building */}
      <rect x="66" y="138" width="148" height="12" rx="6" fill="#FFFFFF" />
      <rect x="76" y="128" width="128" height="10" rx="4" fill="#D8E9FA" />
      {/* Pillars */}
      <rect x="88" y="84" width="14" height="44" rx="4" fill="#FFFFFF" />
      <rect x="118" y="84" width="14" height="44" rx="4" fill="#FFFFFF" />
      <rect x="148" y="84" width="14" height="44" rx="4" fill="#FFFFFF" />
      <rect x="178" y="84" width="14" height="44" rx="4" fill="#FFFFFF" />
      {/* Roof & Dome */}
      <polygon points="68,84 140,42 212,84" fill="#EBF5FF" />
      <circle cx="140" cy="68" r="9" fill="#2578C9" />
      <rect x="136" y="28" width="8" height="16" rx="4" fill="#9ED5FF" />

      {/* Floating Status Card */}
      <rect x="190" y="92" width="100" height="62" rx="12" fill="#FFFFFF" />
      <rect x="202" y="106" width="52" height="8" rx="4" fill="#0B2545" />
      <rect x="202" y="120" width="74" height="6" rx="3" fill="#C7DDF4" />
      <rect x="202" y="134" width="22" height="7" rx="3.5" fill="#0B2545" />
      <rect x="228" y="134" width="22" height="7" rx="3.5" fill="#2578C9" />
      <rect x="254" y="134" width="22" height="7" rx="3.5" fill="#5CB0F2" />

      {/* Floating Badge */}
      <rect x="204" y="34" width="86" height="32" rx="10" fill="#EBF5FF" />
      <circle cx="221" cy="50" r="8" fill="#1A7A6D" />
      <path d="M217.5 50l2.2 2.2 4.3-4.4" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="234" y="45" width="44" height="9" rx="4.5" fill="#0B2545" opacity="0.82" />
    </svg>
  );
}

function CommunityIllustration() {
  return (
    <svg viewBox="0 0 320 190" className="onboarding-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ob-bg-3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B2545" />
          <stop offset="55%" stopColor="#165A9E" />
          <stop offset="100%" stopColor="#49A2EE" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" rx="20" fill="url(#ob-bg-3)" />
      <circle cx="268" cy="40" r="46" fill="#FFFFFF" opacity="0.12" />
      <circle cx="52" cy="150" r="48" fill="#7CC4FA" opacity="0.2" />

      {/* Poll Results Card */}
      <rect x="52" y="38" width="136" height="112" rx="14" fill="#FFFFFF" />
      <rect x="66" y="54" width="68" height="9" rx="4.5" fill="#0B2545" />
      <rect x="66" y="76" width="108" height="14" rx="6" fill="#E6F1FC" />
      <rect x="66" y="76" width="84" height="14" rx="6" fill="#2578C9" />
      <rect x="66" y="98" width="108" height="14" rx="6" fill="#E6F1FC" />
      <rect x="66" y="98" width="58" height="14" rx="6" fill="#5CB0F2" />
      <rect x="66" y="120" width="108" height="14" rx="6" fill="#E6F1FC" />
      <rect x="66" y="120" width="38" height="14" rx="6" fill="#0B2545" />

      {/* Calendar Event Card */}
      <rect x="200" y="36" width="76" height="72" rx="14" fill="#FFFFFF" />
      <rect x="200" y="36" width="76" height="22" rx="10" fill="#2578C9" />
      <rect x="200" y="48" width="76" height="10" fill="#2578C9" />
      <text x="238" y="88" textAnchor="middle" fill="#0B2545" fontFamily="Sora, sans-serif" fontSize="26" fontWeight="700">
        14
      </text>

      {/* Citizen Avatars */}
      <g transform="translate(186 122)">
        <circle cx="18" cy="18" r="18" fill="#0B2545" stroke="#FFFFFF" strokeWidth="3" />
        <text x="18" y="23" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">EA</text>
        <circle cx="48" cy="18" r="18" fill="#2578C9" stroke="#FFFFFF" strokeWidth="3" />
        <text x="48" y="23" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">MB</text>
        <circle cx="78" cy="18" r="18" fill="#5CB0F2" stroke="#FFFFFF" strokeWidth="3" />
        <text x="78" y="23" textAnchor="middle" fill="#0B2545" fontSize="11" fontWeight="700">PN</text>
      </g>
    </svg>
  );
}

const SLIDES = [
  {
    id: 'journal',
    Illustration: JournalIllustration,
    eyebrow: 'Screen 1 · Civic Journal',
    title: 'Capture Every Civic Action',
    description:
      'Document town halls, public comments, volunteer hours, and voting milestones in a calm, organized journal built for everyday citizens.',
    highlights: ['Pinned notes & tags', 'Follow-up reminders', 'Civic hours tracking'],
  },
  {
    id: 'services',
    Illustration: ServicesIllustration,
    eyebrow: 'Screen 2 · Government Services',
    title: 'Navigate City Services Easily',
    description:
      'Browse local departments, prepare required documents with interactive checklists, report neighborhood issues, and track requests live.',
    highlights: ['12+ municipal guides', 'Document checklists', 'Live status timeline'],
  },
  {
    id: 'participate',
    Illustration: CommunityIllustration,
    eyebrow: 'Screen 3 · Community Participation',
    title: 'Stay Connected & Make an Impact',
    description:
      'RSVP for local meetings, vote in community polls, and reach elected representatives directly — every action links back to your journal.',
    highlights: ['One-tap event RSVPs', 'Interactive local polls', 'Direct rep outreach'],
  },
];

export default function OnboardingView({ onFinish }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const Illustration = slide.Illustration;
  const isFirst = index === 0;
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="onboarding-screen">
      <div className="onboarding-card">
        <div className="onboarding-top">
          <div className="brand">
            <div className="brand-mark" style={{ width: 32, height: 32, borderRadius: 10 }}>
              <ScrollText size={16} />
            </div>
            <span className="brand-name" style={{ fontSize: '1.08rem' }}>
              CivNote
            </span>
          </div>
          <div className="row-gap">
            <span className="small muted" style={{ fontWeight: 600 }}>
              {index + 1} of {SLIDES.length}
            </span>
            <button type="button" className="link-btn" onClick={onFinish}>
              Skip
            </button>
          </div>
        </div>

        <div key={slide.id} className="onboarding-body">
          <div className="onboarding-svg-wrap">
            <Illustration />
          </div>

          <div className="page-eyebrow" style={{ marginTop: 22 }}>
            {slide.eyebrow}
          </div>
          <h1 className="onboarding-title">{slide.title}</h1>
          <p className="onboarding-desc">{slide.description}</p>

          <div className="onboarding-highlights">
            {slide.highlights.map((item) => (
              <div key={item} className="onboarding-pill">
                <Check size={14} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="onboarding-footer">
          <div className="onboarding-dots" role="tablist" aria-label="Onboarding steps">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`onboarding-dot ${i === index ? 'active' : ''}`}
                aria-label={`Go to onboarding screen ${i + 1}`}
                aria-selected={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div className="row-gap">
            <button
              type="button"
              className="btn btn-outline"
              disabled={isFirst}
              style={isFirst ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => (isLast ? onFinish() : setIndex((i) => i + 1))}
            >
              {isLast ? 'Get Started' : 'Next'} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
