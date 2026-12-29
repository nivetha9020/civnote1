import React, { useEffect } from 'react';
import { ScrollText } from 'lucide-react';

export default function SplashScreen({ onComplete, duration = 2600 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, duration);
    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  return (
    <div
      className="splash-screen"
      role="status"
      aria-label="CivNote — Civic Participation Journal"
      onClick={onComplete}
    >
      <div className="splash-orb splash-orb-1" />
      <div className="splash-orb splash-orb-2" />
      <div className="splash-grid" />

      <div className="splash-content">
        <div className="splash-logo-wrap">
          <div className="splash-logo-ring" />
          <div className="splash-logo">
            <ScrollText size={44} strokeWidth={2.1} />
          </div>
        </div>

        <h1 className="splash-title">CivNote</h1>
        <p className="splash-tagline">Civic Participation Journal</p>

        <div className="splash-progress-track" aria-hidden="true">
          <div
            className="splash-progress-fill"
            style={{ animationDuration: `${duration}ms` }}
          />
        </div>
        <span className="splash-hint">Loading your civic workspace…</span>
      </div>
    </div>
  );
}
