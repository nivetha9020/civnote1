# CivNote — Civic Participation Journal

A responsive mobile-first **React + JavaScript + HTML + CSS** civic participation journal and government services companion, prepared for both **Web (PWA)** and **Android (Capacitor)** — no Flutter or Dart required.

# Application ID

- Application Name: CivNote
- Application ID: "com.civnote.app"
- Application Type: Civic Participation & Government Services Application
- Platform: Web Application (PWA) and Android
- Repository: https://github.com/nivetha9020/civnote1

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

# Application Features

 
 #Civic Dashboard

- Provides an overview of the user's civic activities.
- Displays quick actions for accessing important application sections.
- Helps users monitor their civic participation progress.
# Build & sync web bundle into Android
npm.cmd run cap:sync

# Open Android project in Android Studio
npm.cmd run cap:open:android
```
#Government Services Directory

- Provides a centralized directory of government-related services.
- Helps users explore available civic and public service information.
- Includes a service request tracking interface.
- Provides an organized way to manage service-related activities.

# Civic Participation Journal

- Allows users to create and maintain civic activity entries.
- Supports editing and viewing saved journal entries.
- Provides search and filter options to organize records.
- Helps users track their participation history.

#  Government Services Directory

- Provides a centralized directory of government-related services.
- Helps users explore available civic and public service information.
- Includes a service request tracking interface.
- Provides an organized way to manage service-related activities.

## End Users

CivNote is designed for:

1. General Citizens: People who want to stay informed and participate in civic activities.
2. Students: Students interested in community development and social responsibility.
3. Community Volunteers: Individuals involved in local improvement and public welfare activities.
4. Social Organizations: Groups that encourage civic awareness and community participation.
5. Local Community Members: Residents who want to record and organize neighborhood issues.
6. Civic Awareness Groups: Organizations promoting citizen engagement and public participation.

# Technical Flow

Frontend Technologies

- React.js – User interface development.
- JavaScript – Application functionality and logic.
- HTML5 – Application structure.
- CSS3 – Responsive design and styling.

Application Architecture

- "index.html" – Main application entry point.
- "src/main.jsx" – React application initialization.
- "src/App.jsx" – Main application layout, navigation, and state orchestration.
- "src/views/" – Dashboard, Journal, Services, Participate, and Profile pages.
- "src/components/" – Reusable UI components, modals, and issue reporting interfaces.
- "src/hooks/useCivNoteState.js" – Application state and theme management.
- "src/data/seedData.js" – Initial civic categories, services, events, polls, and representative data.
- "src/utils/storage.js" – Local data storage, date


Data Flow

1. The user opens the CivNote application.
2. React initializes the application interface.
3. The user navigates through the dashboard, journal, services, participation, and profile sections.
4. User interactions are managed through React components and application state.
5. Application data is persisted using browser local storage.
6. Users can access saved information and export supported data as JSON.
7. The web application can be installed as a PWA.
8. Capacitor provides the Android application integration.

Build and Deployment

- Vite – Development server and production build tool.
- Capacitor – Android application integration.
- PWA Manifest – Installable web application support.
- GitHub – Source code hosting and version control.

6. Project Repository

GitHub Repository:

https://github.com/nivetha9020/civnote1

7. Project Objective

The main objective of CivNote is to encourage active citizenship by providing a simple digital platform for civic awareness, community participation, government service discovery, and issue tracking.

CivNote aims to make civic engagement more accessible, organized, and convenient through a user-friendly digital experience.


