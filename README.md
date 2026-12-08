# MediSlot — Set B

MediSlot is a clinic appointment booking app built with React, Express, and MongoDB. Patients can book and cancel appointments, and doctors can update visit status.

## Local setup

Requires Node.js 22 and MongoDB 6.0+ (local or Atlas).

### Backend

From the project root in PowerShell:

```powershell
cd backend
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set `MONGO_URI`, `JWT_SECRET`, and `SEED_DOCTOR_PASSWORD` in `backend/.env`. For a new local database, use `mongodb://127.0.0.1:27017/medislot`.

```powershell
npm run seed
npm start
```

### Frontend

From the project root in a second PowerShell terminal:

```powershell
cd frontend
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. The frontend uses `http://localhost:5000/api/v1` by default. Update `VITE_API_URL` in `frontend/.env` if the API runs elsewhere.

## Sign in

- **Patient** — Register in the app, then sign in to book an appointment.
- **Doctor** — Sign in as `doctor@medislot.test` with the password set when the account was seeded. Use the appointment ID from the booking response to update its status.
