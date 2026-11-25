# ThinkTank

ThinkTank is a small website that helps students build effective study habits through short, practical tips. Built with [Next.js](https://nextjs.org) (App Router), React and [Heroicons](https://heroicons.com). IT415 Individual Activity.

## Features

- **Tips** (`/tips`): searchable, filterable list of study tips
  - Categories: Planning, Focus, Learning, Wellbeing
  - Bookmark tips and filter by "Saved" (stored in `localStorage`)
- **Tip of the Day** on the home page, one tip per calendar day
- **Pomodoro timer** (`/timer`): 25-minute focus / 5-minute break, with an in-page alert, beeps and an optional browser notification when a session ends
- **Dark mode** (follows your system setting), **mobile-friendly layout**, sticky header with active-link highlighting
- Skip link, keyboard focus outlines and reduced-motion support
- Custom 404 page; `/techniques` redirects to `/tips`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build` (production build) and `npm start` (serve the build).

## Project structure

```
app/
  layout.js        Root layout, header, footer, title template
  page.js          Home page
  tips/page.js     Tips page
  timer/page.js    Timer page
  not-found.js     404 page
  globals.css      Styles (CSS variables for light/dark themes)
components/
  Header.js, NavLinks.js   Site header and navigation
  TipCard.js               Reusable card
  TipsExplorer.js          Search, filters and bookmarks
  TipOfTheDay.js           Daily tip banner
  PomodoroTimer.js         Timer with alerts
lib/
  tips.js                  Tip data and categories
  useSavedTips.js          localStorage bookmark hook
```

## Adding a tip

Add an entry to the `tips` array in `lib/tips.js` with an `id`, `category`, a Heroicons `Icon`, a `title` and a `description`.
