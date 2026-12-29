import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass } from 'lucide-react';

export default function CivicStepper({ topic }) {
  const steps = (topic.actions || []).map((action, idx) => ({
    number: idx + 1,
    title:
      idx === 0
        ? 'Prepare & Review'
        : idx === 1
        ? 'Submit & Participate'
        : 'Track & Follow Up',
    instruction: action,
    detail:
      topic.keyPoints?.[idx] ||
      'Keep notes, confirmation numbers, and contact dates in your CivNote Journal for easy follow-up.',
  }));

  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState({});

  if (steps.length === 0) return null;

  const step = steps[current];
  const isFirst = current === 0;
  const isLast = current === steps.length - 1;
  const doneCount = Object.values(completed).filter(Boolean).length;
  const progressPct = Math.round(((current + 1) / steps.length) * 100);
  const allDone = doneCount === steps.length;

  const handleNext = () => {
    setCompleted((prev) => ({ ...prev, [current]: true }));
    if (!isLast) setCurrent((c) => c + 1);
  };

  const handlePrev = () => {
    if (!isFirst) setCurrent((c) => c - 1);
  };

  return (
    <div className="info-kv" style={{ marginBottom: 20, padding: 18 }}>
      <div className="row-between" style={{ flexWrap: 'wrap', marginBottom: 8 }}>
        <div className="row-gap" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1rem', fontFamily: 'var(--font-serif)' }}>
          <Compass size={18} style={{ color: 'var(--accent)' }} />
          Step-by-Step Civic Guidance
        </div>
        <span className={`badge ${allDone ? 'badge-sage' : 'badge-blue'}`}>
          {allDone
            ? `All ${steps.length} steps completed!`
            : `Step ${current + 1} of ${steps.length} · ${progressPct}%`}
        </span>
      </div>

      {/* Progress bar */}
      <div className="bar-track" style={{ height: 9, marginBottom: 14 }}>
        <div className="bar-fill" style={{ width: `${allDone ? 100 : progressPct}%` }} />
      </div>

      {/* Numbered step indicators */}
      <div className="row-gap" style={{ marginBottom: 14 }}>
        {steps.map((s, idx) => {
          const isCurrent = idx === current;
          const isDone = Boolean(completed[idx]);
          return (
            <button
              key={s.number}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to step ${s.number}`}
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: '0.84rem',
                border: isCurrent
                  ? '2px solid var(--accent)'
                  : isDone
                  ? '2px solid var(--sage)'
                  : '1px solid var(--border-strong)',
                background: isCurrent
                  ? 'linear-gradient(135deg, #0b2545, #2578c9)'
                  : isDone
                  ? 'var(--sage-soft)'
                  : 'var(--bg-elevated)',
                color: isCurrent
                  ? '#ffffff'
                  : isDone
                  ? 'var(--sage)'
                  : 'var(--ink-secondary)',
                transition: 'all 0.2s ease',
              }}
            >
              {isDone && !isCurrent ? <CheckCircle2 size={16} /> : s.number}
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div
        key={current}
        style={{
          padding: 16,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          animation: 'cardUp 0.25s ease',
        }}
      >
        <div className="page-eyebrow" style={{ marginBottom: 4 }}>
          Step {step.number} · {step.title}
        </div>
        <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--ink)', marginBottom: 6 }}>
          {step.instruction}
        </div>
        <p className="small" style={{ margin: 0, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
          {step.detail}
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="row-between" style={{ marginTop: 14 }}>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          disabled={isFirst}
          style={isFirst ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
          onClick={handlePrev}
        >
          <ArrowLeft size={15} /> Previous
        </button>

        <button
          type="button"
          className={`btn btn-sm ${isLast ? 'btn-sage' : 'btn-accent'}`}
          onClick={handleNext}
        >
          {isLast ? (
            <>
              <CheckCircle2 size={15} /> {allDone ? 'Completed' : 'Finish Guide'}
            </>
          ) : (
            <>
              Next <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
