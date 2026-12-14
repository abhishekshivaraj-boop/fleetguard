# FleetGuard: ELD Hub Driver Compliance Platform

A platform for trucking companies to monitor their fleet, manage drivers, track Hours of Service (HOS), and watch compliance.

## Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Lucide React, Recharts
- **Backend:** Node.js, Express.js, JWT + bcryptjs, express-validator
- **Data:** JSON-file store (`backend/data`) behind `services/jsonStore.js`, a temporary stand-in for MongoDB

## Three experiences
| Area | Routes |
|---|---|
| Public | `/` landing page, `/login`, `/register` (driver sign-up) |
| Admin | `/admin/dashboard`, `drivers`, `trucks`, `hos`, `inspections`, `violations` |
| Driver | `/driver/dashboard`, `hos`, `truck`, `compliance`, `profile` |

## Setup
Backend:
```
cd backend
npm install
```
Create `backend/.env`:
```
PORT=5000
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```
Then:
```
node seed.js     # creates the first admin
npm start
```
Frontend (new terminal):
```
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

## Default admin (change after first login)
`admin@eldhub.com` / `Admin@12345`

Drivers created by an admin get the default password `Driver@123`. Drivers can also self-register at `/register`.

## API
Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`

Admin only (CRUD): `/api/drivers`, `/api/trucks`, `/api/hoslogs`, `/api/inspections`, `/api/violations`, `/api/notifications`

Admin: `GET /api/admin/stats`, `GET /api/hos/summary/:driverId`

Driver: `GET /api/driver/me`, `POST /api/driver/hos`

## HOS rules implemented
11 hours driving per day and 70 hours on duty per 8-day cycle. Statuses: `OFF`, `SB`, `D`, `ON`.

## Roadmap
- Replace the JSON store with MongoDB and Mongoose (only `services/jsonStore.js` needs to change)
- Reports and analytics page
- Automatic notifications
