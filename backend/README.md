# VisaConnect Backend

Node.js 20+ / Express / MongoDB API used by the VisaConnect React frontend.

## Setup

```bash
npm install
cp .env.example .env
```

Set `MONGODB_URI`, a long random `JWT_SECRET`, `PORT=5001`, and `CLIENT_URL=http://localhost:5173` in `.env`.

```bash
npm run dev
```

Health check: `GET http://localhost:5001/api/health`

## Optional administrator account

Set your own `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD` in `.env`, then run:

```bash
npm run seed:admin
```

The seed script does not create a default or hardcoded demo administrator.

## API routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (JWT)
- `GET /api/countries`
- `POST /api/applications` (JWT + multipart documents)
- `GET /api/applications/mine` (JWT)
- `GET /api/applications/track?q=...` (JWT; users can only search their own applications)
- `POST /api/consultations` (JWT)
- `GET /api/consultations/mine` (JWT)
- `POST /api/contact`
- Admin-only: `GET /api/admin/stats`, `/users`, `/applications`, `/consultations`, `/messages`
- Admin-only status updates: `PATCH /api/admin/applications/:id/status`, `PATCH /api/admin/consultations/:id`

## Document storage

Application files are written to the backend's local `uploads/` directory and are not exposed through a public static URL. This is suitable for local development only. Before production, configure encrypted private object storage, malware scanning, retention/deletion policies, and authenticated document download authorization. Use synthetic test documents during development.

Country catalogue is configuration data in `data/countries.json`; applicants and transactions are not seeded with demo records.
