# TaskVerse AI

A frontend-only productivity SaaS: tasks, habits, analytics, gamification, and
an AI assistant simulation, all persisted to LocalStorage behind a service
layer that can later be swapped for a real backend.

## Status: Complete -- every route is real and working

Every link in the sidebar goes to a real, functional page. Nothing 404s,
nothing is a "coming soon" stub.

| Route | What's there |
|---|---|
| `/` | Landing page -- hero, features, AI showcase demo, testimonials, pricing, FAQ, CTA, all Framer Motion + glassmorphism |
| `/login`, `/register`, `/forgot-password` | Real auth against LocalStorage (Zod-validated forms, hashed passwords -- not real security, see note below) |
| `/dashboard` | Welcome card + daily quote, quick-add task, stat cards, today's tasks, mini calendar, today's habits, upcoming deadlines, weekly + 30-day XP charts, productivity score gauge, best-day-ever card |
| `/tasks` | Full CRUD: search, filter (priority/status), sort, pagination, archive/restore, duplicate, edit modal |
| `/kanban` | Drag-and-drop board (`@hello-pangea/dnd`) across To do / In progress / Done, backed by the same task state as `/tasks` |
| `/calendar` | Month view with due-date dots, click a day to see/complete its tasks |
| `/habits` | Add/delete habits, daily toggle, per-habit streak, 12-week heatmap, 30-day completion % |
| `/analytics` | Weekly tasks/habits bar chart, 30-day XP area chart, tasks-by-priority pie, tasks-by-status bar, 14-day habit consistency line -- all real data, no mock numbers |
| `/ai-assistant` | Chat UI with typing indicator, conversation history (persisted), suggested prompts, and a keyword-based task-breakdown generator that actually adds tasks to your board |
| `/achievements` | Grid of 10 real achievement definitions with locked/unlocked state and an overall progress bar |
| `/profile` | Avatar, editable name, level/XP progress bar, stats, unlocked badges |
| `/settings` | Theme mode + accent color, notification toggles, data export/import (downloads/reads a JSON backup), reset app, logout |

## Architecture

```
src/
  components/
    ui/             Button, GlassCard, Modal, Toggle, FormField, AuroraBackground
    landing/        landing-page sections
    layout/         Sidebar, Topbar (the authenticated app shell)
    auth/           ProtectedRoute, AuthShell
    dashboard/      Dashboard-specific cards/charts
    tasks/          TaskRow, TaskFormModal
    habits/         HabitHeatmap, AddHabitModal
    analytics/      Analytics-only charts (pie/bar/line)
  pages/            one component per route
  layouts/          AppLayout (sidebar + topbar + <Outlet/>)
  contexts/         ThemeContext, UserContext, TasksContext, HabitsContext,
                    GamificationContext, AIContext, SettingsContext -- each
                    exports a Provider + a custom hook (useTheme, useTasks,
                    useHabits, useGamification, useAI, useSettings, useUser).
                    Components never call useContext directly.
  hooks/            useChartTheme -- theme-aware color tokens for Recharts,
                    since charts can't read Tailwind classes/CSS vars directly
  services/         storageService.js -- the LocalStorage seam every context
                    reads/writes through (get/set/remove/exportAll/importAll/
                    clearAll). Swapping in a real backend later only touches
                    this file.
  utils/            date.js, productivity.js, aiSimulation.js, id.js
  constants/        routes.js, navItems.js
  data/             landingContent.js, seedData.js (realistic demo data)
  styles/           index.css -- Tailwind entry + CSS custom properties for
                    dark/light theming (see below)
```

### How theming actually works
Colors (`base`, `panel`, `border`, `ink`, `ink-dim`) are defined as CSS custom
properties in `src/styles/index.css`, with a light-mode override under
`:root:not(.dark)`. `tailwind.config.js` points its color tokens at
`rgb(var(--c-x) / <alpha-value>)` so opacity modifiers (`bg-base/50`) keep
working. `ThemeContext` just toggles the `dark` class on `<html>` -- the CSS
variables do the rest. Anything that can't read CSS (Recharts tooltips/axes,
react-hot-toast's inline styles) reads from `useChartTheme()` / `useTheme()`
instead. This replaced an earlier, broken version of the toggle that flipped
a class but had no light-theme CSS to switch to.

### Why the storage service matters
Every context reads/writes exclusively through `storageService.get/set/remove`
instead of touching `window.localStorage` directly. A real backend later only
requires changing this one file.

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # eslint
```

## Tech stack

React 19 &middot; Vite &middot; Tailwind CSS &middot; React Router &middot;
Framer Motion &middot; React Hook Form + Zod &middot; React Hot Toast &middot;
Recharts &middot; @hello-pangea/dnd &middot; Lucide React &middot; date-fns

## Known, intentional limitations (frontend-only by design)

- **No real backend.** Everything lives in LocalStorage. Clearing browser
  data clears your workspace -- use Settings > Export data for a backup.
- **Password hashing is a small deterministic hash, not bcrypt/argon2.** Fine
  for a local demo where the "database" is your own browser; not something to
  reuse for a real multi-user product.
- **The AI assistant is a rule-based simulation** (keyword matching -> a
  canned task breakdown), not a real model call -- consistent with the rest
  of the app being frontend-only with no server to call out from.
- **"Forgot password" has no email step** since there's no mail server --  it
  verifies the account exists and lets you set a new password directly.
