# Sports Leagues Explorer

React + TypeScript + Vite SPA for browsing leagues from TheSportsDB. Search and filter leagues by sport, then select a league to view its season badge.

**Live demo:** https://sports-league-silk.vercel.app/

## Run

```bash
npm install
npm run dev
```

Available scripts:

- `npm run build` — TypeScript type check + production build
- `npm run lint` — Run oxlint
- `npm run preview` — Preview the production build

## Design Notes

- **Stack:** React, TypeScript, Vite, TanStack Query.
- League data is fetched once and filtered client-side using a debounced search and a sport dropdown.
- Badge responses are cached per league ID so selecting the same league again doesn't trigger another API request.
- Components follow a single-responsibility approach. `LeagueCard` is presentational and receives an `onClick` handler, while data fetching is handled in hooks.
- TypeScript interfaces are used for API responses, including handling optional and nullable fields returned by the API.
- Styling is implemented with Sass (SCSS), shared variables, and a BEM-style naming convention (`league-card`, `league-card__name`, `league-card--selected`) to keep styles organized and consistent.
- The native **Fetch API** is used for API requests instead of Axios since the application only requires a few simple HTTP requests.
- State is managed using **React hooks** and **TanStack Query**. Redux was intentionally not included because the application doesn't require complex global state management.

## AI Usage

Cursor was used to assist with the initial project scaffolding, component structure, styling suggestions, and occasional code suggestions during development. The application logic, TypeScript models, API integration, state management, caching behavior, and final implementation decisions were completed and reviewed manually.
