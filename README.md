# Learning Management System (MERN)

This workspace now contains a scaffold for:

- Unified Client (Student + Manager + Super Admin): `client`
- Shared API server: `server`

## Quick Start

1. Copy env files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

2. Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017`.

3. Seed manager and super-admin accounts:

```bash
cd server
npm run seed:users
```

4. Run apps in separate terminals:

```bash
npm run dev:server
npm run dev:client
```

## Backend TypeScript

The backend uses TypeScript for its application modules. The refresh-token model
is still JavaScript and is copied to the build without type-checking.

```bash
npm run dev:server
npm --prefix server run typecheck
npm --prefix server run build
npm --prefix server start
```

Build before running `start`; it runs the compiled server from `server/dist`.

## Current API Endpoints

- `GET /health`
- `POST /api/v1/auth/register/student`
- `POST /api/v1/auth/login`
- `GET /api/v1/courses` (student/manager/super_admin)
- `POST /api/v1/courses` (manager/super_admin)
- `PATCH /api/v1/courses/:courseId` (manager/super_admin)
- `DELETE /api/v1/courses/:courseId` (super_admin)

## Next Build Steps

- Add lessons, files, quizzes, orders, payments, enrollments models and routes.
- Add Socket.IO subscriptions in frontend for live updates.
- Add manager/super_admin user bootstrap flow.
- Add backup and audit modules.

## Architecture Documentation

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the complete authentication,
Redux, TypeScript, API, refresh-token, and logout architecture.
