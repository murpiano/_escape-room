# Escape Room

[Русский](README.md)&emsp;English

<img src="docs/screenshot.jpg" width="100%" alt="Escape Room learning project in the browser">

---

Escape Room is an HTML Academy training project for the browser: browse quests, choose a time and location, and manage sample reservations. Kept in my portfolio as an example of my early web development work.

[![CI](https://github.com/murpiano/_escape-room/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_escape-room/actions/workflows/check.yml)

[Demo](https://murpiano.github.io/_escape-room/)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Filter quests by theme and difficulty.
- Open quest details and see the location on a map.
- Sign in to the demonstration, choose a time slot, and save a sample booking.
- View and cancel your bookings; saved reservations survive a page reload.

## How it works

### Learning background

This is my 2024 grading assignment for the [React developer profession](https://htmlacademy.ru/profession/react) at HTML Academy. I built it from September 9 to 16 from the supplied markup and specification, without a pull-request review. [Arthur Litovko](https://htmlacademy.ru/profile/id6927) was my mentor on the training track. HTML Academy supplied the layout and assets; I implemented the application.

This portfolio copy retains the original assignment in `markup/` and its `VALIDATION.md` note, with maintenance fixes and an independent demo. The demo builds from this repository's current `main` branch.

### Quests and reservations

React and TypeScript render the pages. Redux Toolkit manages quests, booking locations, and user state. React Hook Form validates contact details and participant counts; Leaflet displays OpenStreetMap tiles. The local API adapter provides sample quests and available slots, rejects duplicate bookings, and saves reservations in browser storage.

The demonstration works without the training API. Its notice identifies the sample data. Add `?source=api` before the URL's `#` to use the original academy API instead; its availability is outside this project's control. Hash routes keep internal pages working when refreshed on GitHub Pages.

## Install

### For users

[Demo](https://murpiano.github.io/_escape-room/)

Choose a quest, sign in with the prefilled `guest@example.com` and `demo123`, then choose a time slot and participant count. The interface is in Russian. Use fictional contact details; the demo does not reserve a real room.

### For developers

Use Node.js 22 and npm. The existing React 18 and Vite toolchain is retained.

```bash
git clone https://github.com/murpiano/_escape-room.git
cd _escape-room
npm ci
npm start
```

Open `http://localhost:5173/_escape-room/`. To build and preview:

```bash
npm run build
npm run preview
```

The production output is `dist/`.

## Testing

```bash
npm run lint
npm test -- --run --threads false
npm run build
```

GitHub Actions runs lint, tests, and build for pull requests and publishes successful builds from `main` to GitHub Pages. After a successful publication it removes obsolete deployment records, keeping only the current demo.

Automated tests cover booking data, duplicate prevention, cancellation, invalid stored JSON, and missing quests. Browser checks cover login, filtering, booking, persistence after reload, and cancellation.

## Rough edges

- Quests, addresses, and available slots are demonstration data. No booking reaches an operator, and no payment is taken.
- Map tiles require an internet connection. The original layout and visual assets are retained.
- Saved demo data belongs to this browser and is lost when its site storage is cleared. Storage must be enabled to save changes.
- The original toolchain contains legacy dependencies. This is a learning project, not a production service.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
