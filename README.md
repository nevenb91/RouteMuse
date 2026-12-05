RouteMuse MERN

An AI-assisted travel planner built with MongoDB, Express, React, and Node.js. This is a separate implementation intended for GitHub and Node-capable hosting; it does not replace the PHP/MariaDB package deployed to IONOS shared hosting.

## Features

- Account registration and sign-in with bcrypt password hashing and an HTTP-only JWT session cookie.
- Guest demo account with sample itineraries and read-only permissions enforced by the API.
- AI itinerary generation from destination, dates, duration, budget, interests, and travel style.
- Server-side OpenAI integration with structured JSON validation; the API key never reaches the browser.
- Saved trips, per-user authorization, notes, deletion, Google Maps links, and a five-generation daily limit per account.
- Responsive RouteMuse travel-journal interface based on the visual identity of the original project.
- Express security headers, request-size limits, login/API rate limits, Zod request validation, and MongoDB ownership filtering.

## Stack

- **MongoDB + Mongoose** for accounts, itinerary records, embedded daily activities, and AI request usage.
- **Express + Node.js** for REST endpoints and business rules.
- **React + Vite** for the responsive single-page interface.
- **OpenAI API** called from the server with a configurable model.
- **JWT in an HTTP-only cookie** for authentication.

## Run locally

Requirements: Node.js 20 or newer, npm, MongoDB Community Server or a MongoDB Atlas cluster, and an OpenAI API key if you want to generate new trips.

1. Copy `server/.env.example` to `server/.env`.
2. Set `MONGODB_URI` to your local or Atlas database connection string.
3. Set `JWT_SECRET` to a unique random value of at least 32 characters.
4. Add your `OPENAI_API_KEY` to `server/.env` for itinerary generation. Leave it blank if you only want to explore existing demo trips.
5. In the project root, install packages and seed the guest account:

   ```bash
   npm install
   npm run seed
   ```

6. Start the API and React development server:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:5173`.

The API runs at `http://localhost:5000`; Vite proxies `/api` requests to it. Health check: `http://localhost:5000/api/health`.

## Guest demo

Seed with the defaults in `server/.env.example`, then use:

- Email: `demo@nevenbubnjar.dev`
- Password: `RouteMuseDemo2026!`

The seed command creates three sample trips. The demo account is read-only: the API rejects itinerary generation, note edits, and trip deletion for demo users. The frontend displays these demo credentials on the sign-in screen; if you change the demo values in `server/.env`, also update `DEMO_EMAIL` and `DEMO_PASSWORD` at the top of `client/src/main.jsx` before building the frontend.

## Deploying from GitHub

This version needs a host that can run a persistent Node.js server and a MongoDB database (for example, a Node-capable application platform plus MongoDB Atlas). IONOS Webhosting Plus shared hosting does not run this MERN server package as-is; keep using `../routemuse/ionos-upload/` for the currently deployed IONOS site.

For production, configure these server environment variables in the hosting dashboard, never commit them to GitHub:

- `NODE_ENV=production`
- `MONGODB_URI`
- `JWT_SECRET` (unique, high-entropy secret)
- `CLIENT_ORIGIN` (the exact public React site origin)
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (optional; defaults to `gpt-4o-mini`)
- `DEMO_EMAIL` and `DEMO_PASSWORD` (optional, set before seeding)

Build the frontend with `npm run build`. The generated client files are in `client/dist`; the Express server serves that build and handles the SPA fallback automatically. Deploy the repository as a Node web service, run `npm install` during build and `npm start` to launch it. With a separate frontend origin, set `VITE_API_BASE` at client build time to the API origin, update `CLIENT_ORIGIN`, and use HTTPS so secure cookies work.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Clear session cookie |
| GET | `/api/auth/me` | Current account |
| GET | `/api/trips` | List current account's trips |
| POST | `/api/trips/generate` | Generate and save itinerary |
| PATCH | `/api/trips/:id` | Update a personal note |
| DELETE | `/api/trips/:id` | Delete a trip |

## Repository safety

The repository intentionally contains no real API key, production database URI, or session secret. Keep `server/.env` out of version control. Rotate credentials immediately if they are ever committed or shared.
