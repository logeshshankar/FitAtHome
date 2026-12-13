# FitAtHome

**Your fitness. Your space. Your strength.** A premium, installable home-fitness platform built with Angular: daily workout poses, a guided workout library, multi-week programs, timed workout player, daily challenges, and progress tracking — no gym required.

## Features

- **Daily Pose** — deterministic date-based pose schedule with pose detail pages, form cues, and streak tracking.
- **Workout Library** — 14 guided workouts with search, category, difficulty, and duration filters.
- **Workout Player** — full-screen session flow with prep/work/rest phases, interval timers, pause/skip/previous, keyboard shortcuts, and completion summaries.
- **Programs** — multi-week programs with a live weekly schedule, active program state, and progress.
- **Challenges** — daily challenge with timer modal, modifications, week strip, and badges.
- **Dashboard** — greeting, stat cards, weekly/monthly charts, today's focus, badges, and recent activity.
- **Profile & Goals** — reactive forms, avatar upload, notification preferences, and goal-driven recommendations.
- **Membership** — free/premium plans with billing toggle, comparison table, and simulated upgrade flow.
- **Auth** — login, registration, demo account, guest/auth guards, and password reset flow.
- **PWA** — install prompt, offline caching, and in-app update banner.

## Tech stack

- Angular 22 (standalone components, signals, RxJS, lazy routes)
- SCSS design system with CSS custom properties
- Chart.js (custom chart component) and Lucide icons
- `@angular/service-worker` for installability, offline support, and updates
- localStorage-backed services designed to be swapped for a REST API
- Vitest for unit tests, Prettier for formatting

## Getting started

```bash
npm install
npm start        # dev server at http://localhost:4200
```

Other scripts:

```bash
npm run build    # production build to dist/
npm run watch    # incremental development build
npm test -- --watch=false
```

### Demo account

```
email:    demo@fitathome.com
password: fitathome
```

The demo member is premium and comes seeded with sample history so the dashboard and progress views render immediately.

## PWA

The service worker is enabled in production builds only:

```bash
npm run build
npx serve dist/fitathome/browser   # or any static server
```

Serve over `localhost` or HTTPS to test installation and offline mode. `ng serve` intentionally skips the service worker.

- The app shell, lazy chunks, and icons are cached on install.
- Google Fonts and remote images are cached as data groups.
- A floating banner appears when a new version is deployed.
- Install entry points: the footer "Install app" button and the install card.

## Project structure

```
src/app/
├── core/        # services, guards, data sets, date utils
├── shared/      # icon, modal, timer, charts, cards, banner, etc.
├── features/    # home, daily-pose, workouts, programs, challenges,
│                # dashboard, profile, goals, membership, auth, about, 404
└── layouts/     # main layout and split auth layout
public/          # favicon, PWA icons, manifest, robots.txt
```

## Accessibility

- Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (homepage)
- Skip link, landmarks, focus-visible styles, labeled controls, and WCAG contrast-checked text
- Reduced-motion support and responsive layouts from 360px up
