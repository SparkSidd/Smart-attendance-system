# SID Attendance System - Smart Gamified Attendance System

Frontend prototype for a gamified attendance platform, built during a 2-hour design hackathon and then stabilized for cleaner routing, auth guards, and repo quality checks.

## Current Status

- Frontend-only application (no backend or real database yet)
- Mock authentication and mock data flows
- Role-based route protection for student and teacher areas
- Responsive UI with React + Tailwind + Framer Motion

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Framer Motion
- Recharts

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open:

- http://localhost:3000

## Demo Login Credentials

Student:
- Email: student@sid.edu
- Password: password

Teacher:
- Email: teacher@sid.edu
- Password: password

## Scripts

- `npm run dev` - Run local development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript checks
- `npm run lint` - Run ESLint checks
- `npm run check` - Run typecheck + lint + build in sequence

## What Was Hardened

- Fixed Tailwind/PostCSS pipeline so styles compile correctly
- Fixed role-guard loophole in protected routes
- Fixed teacher sidebar broken route (`/teacher/mark-attendance`)
- Improved login flow to use actual user input and fail invalid credentials
- Added safer localStorage parsing for auth state restoration
- Made splash screen redirect to the correct dashboard when already signed in
- Added project hygiene files (`.gitignore`, TypeScript config, ESLint config)

## Known Limitations

- Auth is still mock/demo and not secure for production use
- No API integration yet
- No persistent data backend
- Charts and lists use static sample data

## Suggested Next Milestones

1. Add backend auth (JWT/session) with hashed passwords
2. Replace mock data with API-driven state
3. Add unit and integration tests (Vitest + React Testing Library)
4. Split large bundles with route-based code splitting
5. Add CI workflow for `npm run check`

## License

This project currently has no license file. Add one before public reuse/distribution.


