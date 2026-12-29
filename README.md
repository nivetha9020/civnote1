# CivNote — Civic Participation Journal

A responsive mobile-first **React + JavaScript + HTML + CSS** civic participation journal and government services companion, prepared for both **Web (PWA)** and **Android (Capacitor)** — no Flutter or Dart required.

## Folder Structure

```text
c:\civnote1\
├── index.html                  # App entry & PWA/mobile meta tags
├── capacitor.config.json       # Android/Capacitor config (com.civnote.app)
├── package.json                # Dependencies & Web/Android scripts
├── vite.config.js              # Vite bundler config
├── public/
│   ├── manifest.json           # Web App Manifest (installable PWA)
│   └── icon.svg                # App icon
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Shell, navigation & state orchestration
    ├── styles/
    │   └── index.css           # Design tokens, dark mode & responsive CSS
    ├── hooks/
    │   └── useCivNoteState.js  # Persisted state & theme hook
    ├── data/
    │   └── seedData.js         # Civic categories, services, events, polls, reps
    ├── utils/
    │   └── storage.js          # localStorage, date helpers & JSON export
    ├── components/
    │   ├── ui/                 # Reusable UI primitives
    │   │   ├── index.js
    │   │   ├── Modal.jsx
    │   │   ├── PageHeader.jsx
    │   │   ├── SearchBar.jsx
    │   │   ├── FilterChips.jsx
    │   │   └── EmptyState.jsx
    │   ├── BadgeHelpers.jsx    # Badge class helpers & Modal re-export
    │   ├── EntryModal.jsx      # New / edit journal entry modal
    │   ├── EntryDetailModal.jsx# Journal entry reader & status controls
    │   └── IssueReportModal.jsx# Report issue / start service request modal
    └── views/
        ├── HomeView.jsx        # Civic dashboard & quick actions
        ├── JournalView.jsx     # Searchable, filterable civic journal
        ├── ServicesView.jsx    # Gov services directory & request tracker
        ├── ParticipateView.jsx # Events, polls & elected representatives
        └── ProfileView.jsx     # Insights, milestones, theme & JSON backup
```

## Scripts

```powershell
# Start local web dev server
npm.cmd run dev

# Build production web bundle (dist/)
npm.cmd run build

# Add Android native project (one-time)
npm.cmd run cap:add:android

# Build & sync web bundle into Android
npm.cmd run cap:sync

# Open Android project in Android Studio
npm.cmd run cap:open:android
```
