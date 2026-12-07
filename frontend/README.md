# VisaConnect Frontend

React + Vite frontend integrated with the VisaConnect Express API.

## Setup

1. Install Node.js 20+ and start MongoDB.
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_URL=http://localhost:5001/api`.
4. Run `npm install`.
5. Run `npm run dev`.

## Authentication and protected pages

Create a user account from `/signup`, then log in at `/login`. Visa application, consultation, tracking and dashboard pages require a valid JWT. Admin pages require a backend-issued `role: "admin"`.

## Connected API features

- Countries catalogue: `GET /countries`
- Register/login/session: `/auth/register`, `/auth/login`, `/auth/me`
- Applications: create, list mine and track
- Consultations: create and list mine
- Contact message submission
- Admin statistics, user directory, application and consultation review, contact messages

The browser stores only the JWT and basic authenticated user session. Application, consultation, user and contact records are stored by the backend in MongoDB.
