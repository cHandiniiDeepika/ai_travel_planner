# AI Travel Planner India

A practical full-stack project for personalized trip planning across India. The app combines a FastAPI backend, SQLite persistence, a React + Vite frontend, and an AI-assisted travel assistant with retrieval-augmented generation style knowledge matching.

## Architecture

- Frontend: React, Vite, Tailwind CSS, React Router, Leaflet
- Backend: FastAPI, SQLAlchemy, SQLite
- AI: retrieval-based travel knowledge matching with optional OpenAI API support
- Data: seeded Indian destination records and attraction metadata
- Analytics: simple recommendation and budget summaries

## Project structure

- frontend/ — React UI and client-side logic
- backend/ — API, database, models, and AI services
- tests/ — backend verification tests

## Quick start

### 1) Backend

```bash
cd ai-travel-planner/backend
python -m venv .venv
. .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python -c "from app.database.database import create_db_and_tables; create_db_and_tables()"
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend

```bash
cd ai-travel-planner/frontend
npm install
npm run dev -- --host 0.0.0.0 --port 5173
```

### 3) Seed data

```bash
cd ai-travel-planner/backend
python scripts/seed_database.py
```

## Environment variables

Create a copy of `.env.example` and set values for your environment.
Set `ADMIN_EMAILS` to a comma-separated list of registered account email addresses to grant access to the admin dashboard's user list. Keep the local `.env` file private.

### Deploying the backend to Vercel

Set the Vercel project's **Root Directory** to `ai-travel-planner/backend` (relative to this Git repository's root). Vercel detects the FastAPI application in `app/main.py` and installs the packages listed in `requirements.txt`.

Set `SECRET_KEY` in the Vercel environment variables. For persistent user accounts and trip data, also set `DATABASE_URL` to a managed PostgreSQL connection string. The backend supports `postgres://` and `postgresql://` URLs. If no database URL is configured, Vercel uses a temporary SQLite database under `/tmp`; that allows the function to start, but its data is not persistent across function instances or redeployments.

For a separately deployed Vercel frontend, set `VITE_API_BASE_URL` to the backend deployment's origin (for example, `https://your-backend.vercel.app`, without `/api`). Vite embeds this value at build time, so redeploy the frontend after setting or changing it.

## Features included in this version

- Explore attractions across all 28 Indian states, with image credits
- Home page with destination and travel-vibe photography plus day-by-day featured itinerary pages
- Premium scenic travel styling across the home, explore, destination, and shared navigation views
- Desktop-first navigation with responsive account controls and sign-out
- Trip planner form with generated day-wise itinerary and per-tab draft persistence
- AI assistant using retrieved travel context with optional LLM API integration
- Budget summary and estimation logic
- Interactive map view with day-by-day itinerary routes
- Travel dashboard and resources hub with responsive navigation to the main tools
- State-matched regional food guide with dietary filters and indicative dish prices
- Budget-aware stay comparison with illustrative room photos, date/guest/room estimates, and live hotel/review search links
- Admin dashboard with protected registered-user and submitted trip-preference details
- SQLite database and sample records for India-focused travel planning

Account records and authenticated trip-planning submissions are stored in `backend/travel.db`. The `users` table stores names and email addresses with a password hash (never the plain-text password). The `saved_trip_preferences` table stores the planner inputs and generated day-by-day itinerary for signed-in users. Open the database with a SQLite viewer such as DB Browser for SQLite to inspect its tables.

## Limitations

This is an MVP intended for a student project or startup prototype. Food prices and stay rates are curated estimates, not live menus, verified properties, or booking availability. Stay photos are illustrative and the app does not collect or display property guest ratings or make reservations; users can follow the live search links to find current listings and actual guest reviews. Real-time hotel pricing, in-app booking, live routing, and detailed attraction hours require external APIs and verified data sources.

## License

MIT
