# FitJourney — 30 Days Body Transformation

An offline-first Progressive Web App for a personalized 30-day muscle-building, fat-loss, and posture-improvement program. No backend — all data lives on the user's device (IndexedDB via Dexie).

## Tech Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · React Hook Form + Zod · Recharts · React Router · Dexie (IndexedDB) · vite-plugin-pwa

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL on your phone (same Wi-Fi) or desktop browser to try it.

Other scripts:

```bash
npm run build       # production build → dist/
npm run preview     # preview the production build locally
npm run typecheck   # TypeScript check only
npm run lint        # ESLint
npm run format      # Prettier
```

## Installing as an App

- **Android / Desktop Chrome**: visit the deployed URL, tap the install banner (or the install icon in the address bar).
- **iPhone / iOS Safari**: open the URL in Safari, tap Share → "Add to Home Screen."

The app works fully offline after the first load — all pages, styles, and the icon set are precached by the service worker.

## Project Structure

```
src/
  app/               # (reserved for app-wide providers/config)
  components/
    ui/              # Button, Card, ProgressRing, Chip, etc.
    layout/          # AppShell, BottomNav, TopBar
    shared/          # Toast, InstallPrompt, RestTimer, BeforeAfterSlider
  features/          # one folder per screen/domain
    splash/  onboarding/  dashboard/  meals/  shopping/
    workout/  tracker/  progress-photos/  reports/
    achievements/  profile/  settings/
  lib/
    db/              # Dexie schema + export/import/reset helpers
    calc/            # BMI / BMR / TDEE / macro / water formulas
    data/             # exercise library, food database, 30-day generators, quotes
    export/          # PDF / Excel / CSV / JSON export
    hooks/           # useProfile, useSettings, useLogs, useReminders, useAchievements
    utils/           # cn(), date helpers, confetti
  types/             # shared TypeScript types
```

## Data & Storage

- **Profile & settings**: Dexie table (acts like durable local storage; survives closing the browser).
- **Logs** (meals, workouts, weight, measurements, daily wellness, habits): Dexie tables, reactive via `dexie-react-hooks`.
- **Progress photos**: stored as `Blob`s directly in IndexedDB (no external upload).
- **Backup**: Profile → Export JSON / Import JSON, or Settings → Backup & Restore. Reports → Export also offers Excel (.xlsx), CSV, and a formatted PDF report.

## What's Fully Implemented vs. Scaffolded

Implemented end-to-end: onboarding wizard, dashboard with live rings/stats, 30-day meal planner with logging, shopping list with budget tracking, 30-day workout program with rest timers, body/weight/habit tracking, before/after photo slider, a 4-tab analytics dashboard (line/bar/pie/radar/scatter charts + habit heatmap), achievement badges, JSON/Excel/CSV/PDF export & import, dark mode, browser-notification reminders, and a full offline PWA setup (manifest, service worker, installable on Android/iOS).

Practical substitutions worth knowing about:
- **Exercise "GIFs"** are rendered as icon + written description cards rather than actual animated GIF assets (none were provided/generated).
- **Reminders** use the browser Notification API on a same-session timer; this fires while the app/tab is open or backgrounded, but browsers limit *background* push when the app is fully closed — true push notifications would need a backend push service, which was intentionally excluded per the "no backend" requirement.
- **Language switch (ID/EN)** is wired up in Settings but the UI copy itself is currently English-only; the toggle is ready for a translation pass.

## Packaging as a Native Android App

**Option A — Capacitor (recommended, gives Play Store access to native APIs):**

```bash
npm run build
npm install -D @capacitor/core @capacitor/cli @capacitor/android
npx cap init "FitJourney" "com.yourcompany.fitjourney" --web-dir=dist
npx cap add android
npx cap sync
npx cap open android   # opens Android Studio to build/sign your .aab
```

**Option B — Trusted Web Activity (TWA), lighter-weight, wraps the hosted PWA:**

1. Deploy `dist/` to HTTPS hosting (Vercel, Netlify, Firebase Hosting, etc.).
2. Use [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) or [PWABuilder](https://www.pwabuilder.com/) to generate the Android project from your manifest URL.
3. Build and sign the `.aab`, then upload to Google Play Console.

Either path needs your own app icons finalized (see `public/icons/`) and a privacy policy URL for Play Store submission.
