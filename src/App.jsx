import React, { useEffect, useState } from 'react';
import {
  Home,
  BookOpen,
  Bookmark,
  Landmark,
  Compass,
  User,
  Plus,
  Moon,
  Sun,
  Bell,
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  ScrollText,
} from 'lucide-react';
import { REQUEST_STAGES } from './data/seedData';
import { todayISO, validateEntry, validateReminder } from './utils/storage';
import { useCivNoteState } from './hooks/useCivNoteState';
import { useNetworkSync } from './hooks/useNetworkSync';
import { getInitials } from './components/BadgeHelpers';
import EntryModal from './components/EntryModal';
import EntryDetailModal from './components/EntryDetailModal';
import IssueReportModal from './components/IssueReportModal';
import HomeView from './views/HomeView';
import JournalView from './views/JournalView';
import ServicesView from './views/ServicesView';
import ParticipateView from './views/ParticipateView';
import ExploreView from './views/ExploreView';
import SavedView from './views/SavedView';
import NotificationsView from './views/NotificationsView';
import ProfileView from './views/ProfileView';
import SplashScreen from './views/SplashScreen';
import OnboardingView from './views/OnboardingView';
import AuthView from './views/AuthView';
import { loadSession, clearSession } from './utils/auth';
import { getTranslations } from './utils/i18n';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const [state, setState, resetState, storageError, clearStorageError, importState] = useCivNoteState();
  const lang = state.lang || 'en';
  const t = getTranslations(lang);
  const [session, setSession] = useState(loadSession);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSetLang = (nextLang) => {
    setState((prev) => ({ ...prev, lang: nextLang }));
    const nextT = getTranslations(nextLang);
    showToast(nextT.prefs.languageChanged);
  };
  const [flow, setFlow] = useState('splash'); // 'splash' | 'onboarding' | 'auth' | 'app'
  const [tab, setTab] = useState('home');
  const [exploreInitialSection, setExploreInitialSection] = useState('topics');
  const [servicesInitialSubTab, setServicesInitialSubTab] = useState('directory');
  const [servicesInitialDept, setServicesInitialDept] = useState('All');

  const [entryModal, setEntryModal] = useState(null); // null | { initialEntry }
  const [selectedEntryId, setSelectedEntryId] = useState(null);
  const [issueModal, setIssueModal] = useState(null); // null | { prefillService }
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__civnoteToastTimer);
    window.__civnoteToastTimer = setTimeout(() => setToast(null), 2800);
  };

  const { isOnline, syncState, lastSyncedAt, runSync } = useNetworkSync((ts) => {
    showToast(`Back online — synced at ${ts}`);
  });

  const navigate = (targetTab, subTab, deptFilter) => {
    if (targetTab === 'participate') {
      setExploreInitialSection('participate');
      setTab('explore');
    } else if (targetTab === 'explore') {
      setExploreInitialSection(subTab || 'topics');
      setTab('explore');
    } else if (targetTab === 'services') {
      setServicesInitialSubTab(subTab || 'directory');
      setServicesInitialDept(deptFilter || 'All');
      setTab('services');
    } else {
      setTab(targetTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Journal Actions */
  const handleSaveEntry = (entry) => {
    const check = validateEntry(entry);
    if (!check.ok) {
      showToast(check.error);
      return;
    }
    setState((prev) => {
      const exists = prev.entries.some((e) => e.id === entry.id);
      const nextEntries = exists
        ? prev.entries.map((e) => (e.id === entry.id ? entry : e))
        : [entry, ...prev.entries];
      return { ...prev, entries: nextEntries };
    });
    setEntryModal(null);
    showToast('Journal entry saved');
  };

  const handleDeleteEntry = (id) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.id !== id),
    }));
    setSelectedEntryId(null);
    showToast('Journal entry deleted');
  };

  const handleTogglePin = (id) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.map((e) => (e.id === id ? { ...e, pinned: !e.pinned } : e)),
    }));
  };

  const handleUpdateEntryStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    showToast(`Status updated to ${status}`);
  };

  /* Government Services & Requests Actions */
  const handleToggleBookmark = (serviceId) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === serviceId ? { ...s, bookmarked: !s.bookmarked } : s
      ),
    }));
  };

  const handleToggleDocCheck = (key) => {
    setState((prev) => ({
      ...prev,
      checkedDocs: { ...prev.checkedDocs, [key]: !prev.checkedDocs[key] },
    }));
  };

  const handleSubmitIssue = (request, logToJournal) => {
    setState((prev) => {
      const nextRequests = [request, ...prev.requests];
      let nextEntries = prev.entries;
      if (logToJournal) {
        const journalEntry = {
          id: `entry-${Date.now()}`,
          title: request.title,
          category: 'Issue Report',
          date: request.dateSubmitted,
          location: request.location,
          agency: request.department,
          status: 'In Progress',
          hours: 0.5,
          mood: 'concerned',
          pinned: false,
          tags: ['service-request', request.department.toLowerCase().replace(/\s+/g, '-')],
          notes: `Submitted request ${request.id} (${request.type}). ${request.notes}`.trim(),
          actionItem: `Track ticket ${request.id} in Government Services.`,
        };
        nextEntries = [journalEntry, ...prev.entries];
      }
      return { ...prev, requests: nextRequests, entries: nextEntries };
    });
    setIssueModal(null);
    setServicesInitialSubTab('requests');
    setTab('services');
    showToast(`Request ${request.id} submitted`);
  };

  const handleAdvanceRequestStage = (requestId) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === requestId && r.stageIndex < REQUEST_STAGES.length - 1
          ? { ...r, stageIndex: r.stageIndex + 1 }
          : r
      ),
    }));
    showToast('Request stage updated');
  };

  const handleLogRequestToJournal = (req) => {
    setEntryModal({
      initialEntry: {
        title: `Follow-up: ${req.title}`,
        category: 'Issue Report',
        date: todayISO(),
        location: req.location,
        agency: req.department,
        status: req.stageIndex >= REQUEST_STAGES.length - 1 ? 'Resolved' : 'Follow-up',
        hours: 0.5,
        mood: 'neutral',
        tags: ['service-request', req.id.toLowerCase()],
        notes: `Checked status of ${req.id} (currently "${REQUEST_STAGES[req.stageIndex]}"). ${req.notes || ''}`.trim(),
        actionItem: '',
      },
    });
  };

  /* Participation Actions */
  const handleToggleRsvp = (eventId) => {
    let isGoing = false;
    setState((prev) => ({
      ...prev,
      events: prev.events.map((evt) => {
        if (evt.id !== eventId) return evt;
        isGoing = !evt.rsvp;
        return { ...evt, rsvp: !evt.rsvp };
      }),
    }));
    showToast(isGoing ? 'RSVP confirmed — see you there!' : 'RSVP removed');
  };

  const handleVotePoll = (pollId, optionId) => {
    setState((prev) => ({
      ...prev,
      polls: prev.polls.map((poll) => {
        if (poll.id !== pollId) return poll;
        if (poll.userVote === optionId) return poll;
        return {
          ...poll,
          userVote: optionId,
          options: poll.options.map((opt) => {
            if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
            if (opt.id === poll.userVote) return { ...opt, votes: Math.max(0, opt.votes - 1) };
            return opt;
          }),
        };
      }),
    }));
    showToast('Community poll vote recorded');
  };

  const handleLogEventToJournal = (evt) => {
    setEntryModal({
      initialEntry: {
        title: evt.title,
        category: evt.type === 'Volunteering' ? 'Volunteering' : 'Town Hall',
        date: evt.date,
        location: evt.location,
        agency: evt.host,
        status: 'Logged',
        hours: 1.5,
        mood: 'energized',
        tags: [evt.type.toLowerCase().replace(/\s+/g, '-')],
        notes: evt.description,
        actionItem: '',
      },
    });
  };

  const handleLogRepMessage = (rep, subject, body, category = 'Public Comment') => {
    const newEntry = {
      id: `entry-${Date.now()}`,
      title: subject,
      category,
      date: todayISO(),
      location: rep.district || state.profile.ward,
      agency: `${rep.name} (${rep.role})`,
      status: 'Follow-up',
      hours: 0.5,
      mood: 'hopeful',
      pinned: false,
      tags: ['outreach', 'representative'],
      notes: body,
      actionItem: `Watch for reply from ${rep.name}.`,
    };
    setState((prev) => ({ ...prev, entries: [newEntry, ...prev.entries] }));
    showToast(`Logged to your Civic Journal`);
  };

  /* Profile & Theme */
  const handleToggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const handleUpdateProfile = (profile) => {
    setState((prev) => ({ ...prev, profile }));
    showToast('Profile updated');
  };

  const handleUpdateSetting = (key, value) => {
    setState((prev) => ({
      ...prev,
      settings: { ...(prev.settings || {}), [key]: value },
    }));
    showToast('Setting updated');
  };

  const handleResetData = () => {
    resetState();
    showToast('Demo data restored');
  };

  const handleAuthenticated = (nextSession) => {
    setSession(nextSession);
    if (!nextSession.isGuest && nextSession.name) {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, name: nextSession.name },
      }));
    }
    setFlow('app');
    showToast(
      nextSession.isGuest
        ? 'Continuing in Guest Mode'
        : `Welcome, ${nextSession.name.split(' ')[0]}!`
    );
  };

  const handleToggleSaveTopic = (topicId) => {
    setState((prev) => {
      const current = prev.savedTopics || [];
      const exists = current.includes(topicId);
      const next = exists ? current.filter((id) => id !== topicId) : [...current, topicId];
      showToast(exists ? 'Topic removed from bookmarks' : 'Topic bookmarked');
      return { ...prev, savedTopics: next };
    });
  };

  const handleLogTopicToJournal = (topic) => {
    setEntryModal({
      initialEntry: {
        title: `Explored: ${topic.title}`,
        category: 'Public Comment',
        date: todayISO(),
        location: state.profile.city,
        agency: topic.category,
        status: 'Logged',
        hours: 0.5,
        mood: 'hopeful',
        tags: [topic.category.toLowerCase().replace(/\s+/g, '-')],
        notes: topic.summary,
        actionItem: topic.actions?.[0] || '',
      },
    });
  };

  const handleToggleRequirement = (key) => {
    setState((prev) => ({
      ...prev,
      checkedRequirements: {
        ...(prev.checkedRequirements || {}),
        [key]: !(prev.checkedRequirements || {})[key],
      },
    }));
  };

  const handleResetTopicChecklist = (topicId) => {
    setState((prev) => {
      const next = { ...(prev.checkedRequirements || {}) };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${topicId}-`)) delete next[k];
      });
      return { ...prev, checkedRequirements: next };
    });
    showToast('Checklist progress reset');
  };

  const DEFAULT_REMINDERS = [
    {
      id: 'rem-seed-1',
      title: 'Email Council Member Alvarez library usage summary',
      date: '2027-01-11',
      time: '09:30',
      type: 'Follow-Up',
      notes: 'Send before the January budget vote.',
      completed: false,
    },
    {
      id: 'rem-seed-2',
      title: 'Riverbend District 4 Town Hall Meeting',
      date: '2027-01-08',
      time: '18:30',
      type: 'Meeting',
      notes: 'Riverbend Branch Library, Meeting Room A.',
      completed: false,
    },
  ];

  const activeReminders = state.reminders ?? DEFAULT_REMINDERS;
  const pendingReminderCount = activeReminders.filter((r) => !r.completed).length;

  const handleSaveReminder = (reminder) => {
    const check = validateReminder(reminder);
    if (!check.ok) {
      showToast(check.error);
      return;
    }
    setState((prev) => {
      const list = prev.reminders ?? DEFAULT_REMINDERS;
      const exists = list.some((r) => r.id === reminder.id);
      const next = exists
        ? list.map((r) => (r.id === reminder.id ? reminder : r))
        : [reminder, ...list];
      return { ...prev, reminders: next };
    });
    showToast('Reminder saved');
  };

  const handleToggleReminder = (id) => {
    setState((prev) => {
      const list = prev.reminders ?? DEFAULT_REMINDERS;
      return {
        ...prev,
        reminders: list.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)),
      };
    });
  };

  const handleDeleteReminder = (id) => {
    setState((prev) => {
      const list = prev.reminders ?? DEFAULT_REMINDERS;
      return { ...prev, reminders: list.filter((r) => r.id !== id) };
    });
    showToast('Reminder deleted');
  };

  const handleSignOut = () => {
    clearSession();
    setSession(null);
    setFlow('auth');
    showToast('Signed out');
  };

  const selectedEntry = state.entries.find((e) => e.id === selectedEntryId) || null;

  if (flow === 'splash') {
    return (
      <SplashScreen
        onComplete={() => setFlow('onboarding')}
      />
    );
  }

  if (flow === 'onboarding') {
    return (
      <OnboardingView
        onFinish={() => setFlow(session ? 'app' : 'auth')}
      />
    );
  }

  if (flow === 'auth') {
    return <AuthView onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="sidebar-brand">
          <div className="brand">
            <div className="brand-mark">
              <ScrollText size={19} />
            </div>
            <div className="brand-text">
              <span className="brand-name">CivNote</span>
              <span className="brand-tag">{t.brandTag}</span>
            </div>
          </div>
        </div>

        <button
          className="sidebar-cta"
          onClick={() => setEntryModal({ initialEntry: null })}
        >
          <Plus size={18} /> {t.cta.newJournalEntry}
        </button>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`sidebar-link ${tab === id ? 'active' : ''}`}
              onClick={() => navigate(id)}
            >
              <Icon size={19} />
              <span>{t.nav[id] || label}</span>
            </button>
          ))}
          <div style={{ height: 1, background: 'var(--border)', margin: '8px 4px' }} />
          <button
            className={`sidebar-link ${tab === 'services' ? 'active' : ''}`}
            onClick={() => navigate('services')}
          >
            <Landmark size={19} />
            <span>{t.nav.services}</span>
          </button>
          <button
            className={`sidebar-link ${tab === 'notifications' ? 'active' : ''}`}
            onClick={() => navigate('notifications')}
          >
            <Bell size={19} />
            <span>{t.pages.notifTitle}</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-user" onClick={() => navigate('profile')}>
            <div className="avatar avatar-sm" style={{ background: 'var(--primary)' }}>
              {getInitials(state.profile.name)}
            </div>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">{state.profile.name}</div>
              <div className="sidebar-user-ward">{state.profile.ward}</div>
            </div>
          </button>
          <div className="row-gap" style={{ gap: 4 }}>
            <button
              className="icon-btn"
              style={{ width: 34, height: 34, flexShrink: 0, position: 'relative' }}
              onClick={() => navigate('notifications')}
              aria-label="Open notifications"
            >
              <Bell size={16} />
              {pendingReminderCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: -2,
                    right: -2,
                    minWidth: 16,
                    height: 16,
                    borderRadius: '99px',
                    background: 'var(--accent)',
                    color: '#fff',
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    display: 'grid',
                    placeItems: 'center',
                    padding: '0 4px',
                  }}
                >
                  {pendingReminderCount}
                </span>
              )}
            </button>
            <button
              className="icon-btn"
              style={{ width: 34, height: 34, flexShrink: 0 }}
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
            >
              {state.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <header className="mobile-topbar">
        <div className="brand">
          <div className="brand-mark">
            <ScrollText size={18} />
          </div>
          <div className="brand-text">
            <span className="brand-name">CivNote</span>
            <span className="brand-tag">{t.brandTagShort}</span>
          </div>
        </div>
        <div className="topbar-actions">
          <button
            className="icon-btn"
            style={{ width: 'auto', padding: '0 10px', fontSize: '0.76rem', fontWeight: 700 }}
            onClick={() => handleSetLang(lang === 'en' ? 'ta' : 'en')}
            aria-label="Switch language"
          >
            {lang === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <button
            className="icon-btn"
            style={{ position: 'relative' }}
            onClick={() => navigate('notifications')}
            aria-label="Open notifications"
          >
            <Bell size={17} />
            {pendingReminderCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -2,
                  right: -2,
                  minWidth: 16,
                  height: 16,
                  borderRadius: '99px',
                  background: 'var(--accent)',
                  color: '#fff',
                  fontSize: '0.62rem',
                  fontWeight: 700,
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0 4px',
                }}
              >
                {pendingReminderCount}
              </span>
            )}
          </button>
          <button
            className="icon-btn"
            onClick={handleToggleTheme}
            aria-label="Toggle dark mode"
          >
            {state.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="avatar avatar-sm"
            style={{ background: 'var(--primary)' }}
            onClick={() => navigate('profile')}
            aria-label="Open profile"
          >
            {getInitials(state.profile.name)}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-area">
        {/* Storage Error Alert */}
        {storageError && (
          <div className="auth-alert" role="alert" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{storageError}</span>
            <button type="button" className="link-btn" style={{ color: 'var(--danger)' }} onClick={clearStorageError}>
              Dismiss
            </button>
          </div>
        )}

        {/* Internet Connection & Sync Status Banner */}
        <div
          className="row-between"
          style={{
            marginBottom: 14,
            padding: '8px 13px',
            borderRadius: 'var(--radius-sm)',
            border: isOnline ? '1px solid var(--border)' : '1px solid var(--amber)',
            background: isOnline ? 'var(--bg-elevated)' : 'var(--amber-soft)',
            fontSize: '0.79rem',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div className="row-gap" style={{ gap: 7, fontWeight: 600 }}>
            {isOnline ? (
              <Wifi size={15} style={{ color: 'var(--sage)' }} />
            ) : (
              <WifiOff size={15} style={{ color: 'var(--amber)' }} />
            )}
            <span style={{ color: isOnline ? 'var(--ink)' : 'var(--amber)' }}>
              {isOnline
                ? syncState === 'syncing'
                  ? 'Syncing local changes…'
                  : syncState === 'synced'
                  ? 'All civic data synced'
                  : 'Online · Local storage active'
                : 'Offline Mode · Saved topics & journal available'}
            </span>
          </div>
          <div className="row-gap" style={{ gap: 10 }}>
            {lastSyncedAt && (
              <span className="muted" style={{ fontSize: '0.74rem' }}>
                Last synced {lastSyncedAt}
              </span>
            )}
            {isOnline && (
              <button
                type="button"
                className="link-btn"
                style={{ fontSize: '0.76rem' }}
                onClick={runSync}
              >
                <RefreshCw
                  size={13}
                  style={syncState === 'syncing' ? { animation: 'spin 0.9s linear infinite' } : undefined}
                />{' '}
                Sync now
              </button>
            )}
          </div>
        </div>

        {tab === 'home' && (
          <HomeView
            state={state}
            t={t}
            onNavigate={navigate}
            onOpenNewEntry={() => setEntryModal({ initialEntry: null })}
            onOpenReportIssue={() => setIssueModal({ prefillService: null })}
            onSelectEntry={(entry) => setSelectedEntryId(entry.id)}
            onToggleRsvp={handleToggleRsvp}
          />
        )}

        {tab === 'journal' && (
          <JournalView
            entries={state.entries}
            onOpenNewEntry={() => setEntryModal({ initialEntry: null })}
            onSelectEntry={(entry) => setSelectedEntryId(entry.id)}
            onEditEntry={(entry) => setEntryModal({ initialEntry: entry })}
            onDeleteEntry={handleDeleteEntry}
            onTogglePin={handleTogglePin}
          />
        )}

        {tab === 'services' && (
          <ServicesView
            key={`${servicesInitialSubTab}-${servicesInitialDept}`}
            services={state.services}
            requests={state.requests}
            events={state.events}
            checkedDocs={state.checkedDocs}
            initialSubTab={servicesInitialSubTab}
            initialDept={servicesInitialDept}
            onToggleBookmark={handleToggleBookmark}
            onToggleDocCheck={handleToggleDocCheck}
            onOpenReportIssue={(svc) => setIssueModal({ prefillService: svc || null })}
            onAdvanceRequestStage={handleAdvanceRequestStage}
            onLogRequestToJournal={handleLogRequestToJournal}
            onToggleRsvp={handleToggleRsvp}
            onLogEventToJournal={handleLogEventToJournal}
          />
        )}

        {(tab === 'explore' || tab === 'participate') && (
          <ExploreView
            key={exploreInitialSection}
            initialSection={exploreInitialSection}
            savedTopicIds={state.savedTopics || []}
            checkedRequirements={state.checkedRequirements || {}}
            onToggleRequirement={handleToggleRequirement}
            onResetTopicChecklist={handleResetTopicChecklist}
            onToggleSaveTopic={handleToggleSaveTopic}
            onLogTopicToJournal={handleLogTopicToJournal}
            onNavigate={navigate}
            events={state.events}
            polls={state.polls}
            reps={state.reps}
            onToggleRsvp={handleToggleRsvp}
            onVotePoll={handleVotePoll}
            onLogEventToJournal={handleLogEventToJournal}
            onLogRepMessage={handleLogRepMessage}
          />
        )}

        {tab === 'saved' && (
          <SavedView
            state={state}
            onToggleSaveTopic={handleToggleSaveTopic}
            onToggleBookmarkService={handleToggleBookmark}
            onTogglePinEntry={handleTogglePin}
            onSelectEntry={(entry) => setSelectedEntryId(entry.id)}
            onNavigate={navigate}
          />
        )}

        {tab === 'notifications' && (
          <NotificationsView
            reminders={activeReminders}
            events={state.events}
            requests={state.requests}
            onSaveReminder={handleSaveReminder}
            onToggleReminder={handleToggleReminder}
            onDeleteReminder={handleDeleteReminder}
            onNavigate={navigate}
          />
        )}

        {tab === 'profile' && (
          <ProfileView
            state={state}
            t={t}
            lang={lang}
            onSetLang={handleSetLang}
            session={session}
            onSignOut={handleSignOut}
            onUpdateProfile={handleUpdateProfile}
            onUpdateSetting={handleUpdateSetting}
            onImportState={(next) => {
              importState(next);
              showToast('Backup restored successfully');
            }}
            onOpenNotifications={() => navigate('notifications')}
            onToggleTheme={handleToggleTheme}
            onResetData={handleResetData}
          />
        )}
      </main>

      {/* Mobile Floating Action Button */}
      <button
        className="fab-mobile"
        onClick={() => setEntryModal({ initialEntry: null })}
        aria-label="New journal entry"
      >
        <Plus size={24} />
      </button>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Bottom navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${tab === id ? 'active' : ''}`}
            onClick={() => navigate(id)}
          >
            <Icon size={20} />
            <span>{t.nav[id] || label}</span>
          </button>
        ))}
      </nav>

      {/* Modals */}
      {entryModal && (
        <EntryModal
          initialEntry={entryModal.initialEntry}
          onSave={handleSaveEntry}
          onClose={() => setEntryModal(null)}
        />
      )}

      {selectedEntry && (
        <EntryDetailModal
          entry={selectedEntry}
          onClose={() => setSelectedEntryId(null)}
          onEdit={(entry) => {
            setSelectedEntryId(null);
            setEntryModal({ initialEntry: entry });
          }}
          onDelete={handleDeleteEntry}
          onTogglePin={handleTogglePin}
          onUpdateStatus={handleUpdateEntryStatus}
        />
      )}

      {issueModal && (
        <IssueReportModal
          prefillService={issueModal.prefillService}
          onSubmit={handleSubmitIssue}
          onClose={() => setIssueModal(null)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#58b099" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
