# WatchGrid Frontend

The WatchGrid frontend is a responsive React application for discovering movies, managing a personal watchlist, tracking viewing activity, and interacting with personalized recommendations.

It communicates with the WatchGrid FastAPI backend through a typed API client and uses Vite for local development and production builds.

## Features

- Movie discovery and catalog browsing
- Title and semantic movie search
- Movie details, reviews, and related recommendations
- User registration and login
- Watched, liked, disliked, and watchlist actions
- Personalized home recommendations
- User profile and settings pages
- Notifications and movie requests
- Admin dashboard views
- Responsive dark-themed interface

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS 4
- Recharts

## Project structure

```text
frontend/
├── src/
│   ├── api/              Backend API client and types
│   ├── components/       Reusable interface components
│   ├── context/          Application context providers
│   ├── pages/            User-facing pages
│   ├── admin/            Admin dashboard pages
│   ├── data/             Frontend data types and local data
│   ├── App.tsx           Application routes and shell
│   └── main.tsx          Application entry point
├── public/               Static assets
├── package.json          Scripts and dependencies
└── vite.config.ts        Vite and API proxy configuration
```

## Requirements

- Node.js 20+
- npm 10+
- A running WatchGrid backend for authenticated and database-backed features

## Local setup

From the `frontend` directory:

```powershell
npm install
npm run dev
```

The development server is available at `http://localhost:5173`.

By default, requests beginning with `/api` are proxied to `http://localhost:8000`.

## Environment variables

Create a `.env.local` file when a custom API URL is needed:

```env
VITE_API_URL=http://localhost:8000
VITE_DEV_API_URL=http://localhost:8000
```

`VITE_API_URL` controls the URL used by the API client. `VITE_DEV_API_URL` controls the Vite development proxy target.

Do not place secrets in frontend environment variables. Vite exposes `VITE_*` variables to the browser.

## Available commands

```powershell
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build locally
```

## Running with the backend

Start the backend in one terminal:

```powershell
cd ..\backend
uvicorn app.main:app --reload
```

Then start the frontend in a second terminal:

```powershell
cd ..\frontend
npm run dev
```

## Build verification

Run the production build before opening a pull request to catch TypeScript and bundling issues:

```powershell
npm run build
```

## Development notes

- Keep backend communication inside `src/api/`.
- Reuse shared components before creating page-specific duplicates.
- Keep authentication state in `AuthContext`.
- Do not commit `.env.local`, credentials, or generated build artifacts unless intentionally required for deployment.
- Coordinate API changes with the backend schemas and route contracts.
