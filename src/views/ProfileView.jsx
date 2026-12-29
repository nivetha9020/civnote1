import React, { useState } from 'react';
import {
  Award,
  Download,
  RotateCcw,
  Moon,
  Sun,
  MapPin,
  CheckCircle2,
  Pencil,
  BookOpen,
  Users,
  Landmark,
  Vote,
  LogOut,
  Globe,
  Bell,
  Shield,
  Upload,
  HardDrive,
} from 'lucide-react';
import { JOURNAL_CATEGORIES } from '../data/seedData';
import { exportJournalJSON, parseBackupJSON, getStorageStats } from '../utils/storage';
import { getInitials, Modal } from '../components/BadgeHelpers';
import { LANGUAGES, getTranslations } from '../utils/i18n';

export default function ProfileView({
  state,
  t: propT,
  lang = 'en',
  onSetLang,
  session,
  onSignOut,
  onUpdateProfile,
  onUpdateSetting,
  onImportState,
  onOpenNotifications,
  onToggleTheme,
  onResetData,
}) {
  const t = propT || getTranslations(lang);
  const { profile, entries, requests, events, polls, theme } = state;
  const settings = {
    eventReminders: true,
    requestAlerts: true,
    journalNudge: false,
    privateJournal: false,
    localAnalytics: true,
    ...(state.settings || {}),
  };
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState('');
  const storageStats = getStorageStats();

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    const reader = new FileReader();
    reader.onload = () => {
      const res = parseBackupJSON(String(reader.result || ''));
      if (!res.ok) {
        setImportError(res.error);
        return;
      }
      if (onImportState) onImportState(res.state);
    };
    reader.onerror = () => setImportError('Failed to read the selected file.');
    reader.readAsText(file);
    e.target.value = '';
  };

  const totalHours = entries.reduce((sum, e) => sum + (Number(e.hours) || 0), 0);
  const maxCount = Math.max(
    1,
    ...JOURNAL_CATEGORIES.map((c) => entries.filter((e) => e.category === c).length)
  );

  const milestones = [
    {
      id: 'm1',
      title: 'First Civic Note',
      desc: 'Log your very first participation entry.',
      earned: entries.length >= 1,
      icon: BookOpen,
      color: '#153243',
    },
    {
      id: 'm2',
      title: 'Town Hall Regular',
      desc: 'Attend or RSVP to 2+ local meetings.',
      earned:
        entries.filter((e) => e.category === 'Town Hall').length +
          events.filter((e) => e.rsvp).length >=
        2,
      icon: Users,
      color: '#3A6EA5',
    },
    {
      id: 'm3',
      title: 'Service Navigator',
      desc: 'Track 2+ municipal service requests.',
      earned: requests.length >= 2,
      icon: Landmark,
      color: '#C85A32',
    },
    {
      id: 'm4',
      title: 'Community Steward',
      desc: 'Contribute 5+ total civic hours.',
      earned: totalHours >= 5,
      icon: Award,
      color: '#2E6F5E',
    },
    {
      id: 'm5',
      title: 'Active Voter',
      desc: 'Log a voting entry or cast a community poll.',
      earned:
        entries.some((e) => e.category === 'Voting') || polls.some((p) => p.userVote !== null),
      icon: Vote,
      color: '#B47717',
    },
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile(draft);
    setEditing(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-eyebrow">{t.pages.profileEyebrow}</div>
        <h1 className="page-title">{t.pages.profileTitle}</h1>
        <p className="page-subtitle">
          {t.pages.profileSub}
        </p>
      </div>

      {/* Citizen Card */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="row-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div className="avatar avatar-lg" style={{ background: 'var(--primary)' }}>
              {getInitials(profile.name)}
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 4px', fontSize: '1.35rem' }}>
                {profile.name}
              </h2>
              <div className="small muted" style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                <MapPin size={13} /> {profile.ward} · {profile.city}
              </div>
              <span className="badge badge-sage">
                <CheckCircle2 size={12} /> {profile.voterStatus}
              </span>
            </div>
          </div>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              setDraft(profile);
              setEditing(true);
            }}
          >
            <Pencil size={14} /> Edit Profile
          </button>
        </div>
        {profile.bio && (
          <p className="small" style={{ color: 'var(--ink-secondary)', margin: '12px 0 0', lineHeight: 1.5 }}>
            {profile.bio}
          </p>
        )}
      </div>

      {/* Insights Breakdown */}
      <div className="grid-2">
        <div className="card">
          <h3 className="section-title" style={{ marginBottom: 14 }}>
            Entries by Category
          </h3>
          {JOURNAL_CATEGORIES.map((cat) => {
            const count = entries.filter((e) => e.category === cat).length;
            const pct = Math.round((count / maxCount) * 100);
            return (
              <div key={cat} className="bar-row">
                <span className="bar-label">{cat}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${count > 0 ? Math.max(8, pct) : 0}%` }}
                  />
                </div>
                <span className="bar-count">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h3 className="section-title" style={{ marginBottom: 14 }}>
            Summary Snapshot
          </h3>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="info-kv" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                {entries.length}
              </div>
              <div className="small muted">Journal Entries</div>
            </div>
            <div className="info-kv" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--sage)' }}>
                {totalHours.toFixed(1)}h
              </div>
              <div className="small muted">Civic Hours</div>
            </div>
            <div className="info-kv" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>
                {requests.length}
              </div>
              <div className="small muted">Service Requests</div>
            </div>
            <div className="info-kv" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--blue)' }}>
                {polls.filter((p) => p.userVote).length}/{polls.length}
              </div>
              <div className="small muted">Polls Voted</div>
            </div>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="section-header">
        <h2 className="section-title">Civic Milestones</h2>
        <span className="small muted">
          {milestones.filter((m) => m.earned).length} of {milestones.length} earned
        </span>
      </div>
      <div className="grid-2">
        {milestones.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.id} className={`milestone-card ${m.earned ? '' : 'locked'}`}>
              <div
                className="milestone-icon"
                style={{ background: `${m.color}20`, color: m.color }}
              >
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{m.title}</div>
                <div className="small muted">{m.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notification Controls */}
      <div className="section-header">
        <h2 className="section-title">Notification Controls</h2>
        {onOpenNotifications && (
          <button className="link-btn" onClick={onOpenNotifications}>
            <Bell size={13} /> Open Centre
          </button>
        )}
      </div>
      <div className="card">
        {[
          {
            key: 'eventReminders',
            title: 'Meeting & Event Reminders',
            desc: 'Receive reminders for RSVP’d town halls and hearings',
          },
          {
            key: 'requestAlerts',
            title: 'Service Request Alerts',
            desc: 'Notify when municipal ticket stages update',
          },
          {
            key: 'journalNudge',
            title: 'Weekly Journal Prompt',
            desc: 'Gentle reminder to log your weekly civic actions',
          },
        ].map((item, idx, arr) => (
          <div
            key={item.key}
            className="row-between"
            style={{
              padding: idx === 0 ? '0 0 13px' : idx === arr.length - 1 ? '13px 0 0' : '13px 0',
              borderBottom: idx < arr.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.title}</div>
              <div className="small muted">{item.desc}</div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings[item.key] ? 'on' : ''}`}
              onClick={() => onUpdateSetting && onUpdateSetting(item.key, !settings[item.key])}
              aria-label={`Toggle ${item.title}`}
            >
              <span className="toggle-knob" />
            </button>
          </div>
        ))}
      </div>

      {/* Privacy Controls */}
      <div className="section-header">
        <h2 className="section-title">Privacy Controls</h2>
      </div>
      <div className="card">
        <div
          className="row-between"
          style={{ paddingBottom: 13, borderBottom: '1px solid var(--border)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Shield size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Private Journal Mode</div>
              <div className="small muted">Keep all civic notes strictly local — never shared externally</div>
            </div>
          </div>
          <button
            type="button"
            className={`toggle-switch ${settings.privateJournal ? 'on' : ''}`}
            onClick={() =>
              onUpdateSetting && onUpdateSetting('privateJournal', !settings.privateJournal)
            }
            aria-label="Toggle Private Journal Mode"
          >
            <span className="toggle-knob" />
          </button>
        </div>
        <div className="row-between" style={{ paddingTop: 13 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>On-Device Participation Insights</div>
            <div className="small muted">Compute charts and milestones locally in your browser</div>
          </div>
          <button
            type="button"
            className={`toggle-switch ${settings.localAnalytics ? 'on' : ''}`}
            onClick={() =>
              onUpdateSetting && onUpdateSetting('localAnalytics', !settings.localAnalytics)
            }
            aria-label="Toggle On-Device Insights"
          >
            <span className="toggle-knob" />
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="section-header">
        <h2 className="section-title">{t.prefs.title}</h2>
      </div>
      <div className="card">
        <div
          className="row-between"
          style={{ paddingBottom: 14, borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe size={18} style={{ color: 'var(--accent)' }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t.prefs.language}</div>
              <div className="small muted">{t.prefs.languageSub}</div>
            </div>
          </div>
          <div className="row-gap" style={{ gap: 6 }}>
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`chip ${lang === l.code ? 'active' : ''}`}
                onClick={() => onSetLang && onSetLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row-between" style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t.prefs.darkMode}</div>
              <div className="small muted">{t.prefs.darkModeSub}</div>
            </div>
          </div>
          <button
            className={`toggle-switch ${theme === 'dark' ? 'on' : ''}`}
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            <span className="toggle-knob" />
          </button>
        </div>

        <div
          className="row-between"
          style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}
        >
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t.prefs.exportTitle}</div>
            <div className="small muted">
              {t.prefs.exportSub} · <HardDrive size={11} style={{ verticalAlign: 'middle' }} /> {storageStats.kb} KB stored locally
            </div>
            {importError && (
              <div className="field-error" style={{ marginTop: 4 }}>
                {importError}
              </div>
            )}
          </div>
          <div className="row-gap" style={{ gap: 8 }}>
            <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Import JSON
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
            </label>
            <button className="btn btn-outline btn-sm" onClick={() => exportJournalJSON(state)}>
              <Download size={14} /> {t.cta.exportJson}
            </button>
          </div>
        </div>

        <div
          className="row-between"
          style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}
        >
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t.prefs.resetTitle}</div>
            <div className="small muted">{t.prefs.resetSub}</div>
          </div>
          <button className="btn btn-danger btn-sm" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={14} /> {t.cta.reset}
          </button>
        </div>

        <div className="row-between" style={{ paddingTop: 14, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
              {session?.isGuest ? 'Guest Session' : `Signed in as ${session?.email || profile.name}`}
            </div>
            <div className="small muted">
              {session?.isGuest
                ? 'Sign in or create an account to sync your citizen identity'
                : 'Sign out to switch accounts or continue as guest'}
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={onSignOut}>
            <LogOut size={14} /> {session?.isGuest ? 'Sign In' : 'Sign Out'}
          </button>
        </div>
      </div>

      {editing && (
        <Modal
          title="Edit Citizen Profile"
          onClose={() => setEditing(false)}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button type="submit" form="profile-form" className="btn btn-accent">
                Save Profile
              </button>
            </>
          }
        >
          <form id="profile-form" onSubmit={handleSaveProfile}>
            <div className="form-group">
              <label className="form-label" htmlFor="p-name">
                Full Name
              </label>
              <input
                id="p-name"
                className="form-control"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="p-ward">
                  District / Ward
                </label>
                <input
                  id="p-ward"
                  className="form-control"
                  value={draft.ward}
                  onChange={(e) => setDraft({ ...draft, ward: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="p-city">
                  City / Municipality
                </label>
                <input
                  id="p-city"
                  className="form-control"
                  value={draft.city}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="p-voter">
                Voter Status
              </label>
              <select
                id="p-voter"
                className="form-control"
                value={draft.voterStatus}
                onChange={(e) => setDraft({ ...draft, voterStatus: e.target.value })}
              >
                <option value="Registered Voter">Registered Voter</option>
                <option value="Planning to Register">Planning to Register</option>
                <option value="Community Member">Community Member</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="p-bio">
                Civic Interests
              </label>
              <textarea
                id="p-bio"
                className="form-control"
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              />
            </div>
          </form>
        </Modal>
      )}

      {confirmReset && (
        <Modal
          title="Reset All Data?"
          onClose={() => setConfirmReset(false)}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  onResetData();
                  setConfirmReset(false);
                }}
              >
                Yes, Reset Data
              </button>
            </>
          }
        >
          <p className="small" style={{ color: 'var(--ink-secondary)', lineHeight: 1.55, margin: 0 }}>
            This will clear your saved journal entries, requests, bookmarks, and poll votes and restore
            the original sample CivNote data. Consider exporting a JSON backup first.
          </p>
        </Modal>
      )}
    </div>
  );
}
