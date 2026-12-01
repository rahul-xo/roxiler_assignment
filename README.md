# Store Rating App

A web app where users can rate stores from 1 to 5. I built this as part of the FullStack Intern Coding Challenge.

There is one login page for everyone. After login, what you see depends on your role.

## Tech Stack

- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL (hosted on Neon) with Prisma
- Frontend: React (Vite), TypeScript, Tailwind CSS

## Roles

**Admin**
- Sees a dashboard with total users, stores and ratings
- Can add users (normal user, admin, store owner) and stores
- Can see lists of users and stores, filter them and sort them
- Can open any user's details (for a store owner, the store rating is shown too)

**Normal User**
- Can sign up and log in
- Can see all stores, search by name or address, and sort them
- Can give a rating (1 to 5) to a store and change it later

**Store Owner**
- Can log in and see the average rating of their store
- Can see the list of users who rated their store

All roles can change their password and log out.

## Setup

You need Node.js and a PostgreSQL database (I used Neon).

### Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill these:

```
DATABASE_URL=your postgres connection string
JWT_SECRET=any long random string
FRONTEND_URL=http://localhost:5173
```

Then run these in order:

```bash
npx prisma generate
npx prisma migrate deploy
npm run seed
npm run dev
```

The backend runs on http://localhost:3000.

### Frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` and add:

```
VITE_API_URL=http://localhost:3000
```

Then start it:

```bash
npm run dev
```

The frontend runs on http://localhost:5173.

## Admin Login

`npm run seed` creates one admin account:

- Email: `admin@test.com`
- Password: `Admin@1234`

Normal users can sign up from the signup page. Store owners and extra admins are created by the admin.

## Things to Know

- To add a store, first create its owner as a user with the Store Owner role, then add the store and pick that owner. The assignment didn't say how owners are created, so I made it this way.
- One store owner can have only one store.
- A store owner without a store can still log in. Their dashboard just says no store is assigned yet.
- Validation rules (on both frontend and backend):
  - Name: 20 to 60 characters
  - Address: up to 400 characters
  - Password: 8 to 16 characters, with at least one capital letter and one special character
  - Email: standard email format
- Passwords are hashed with bcrypt and the login token is stored in an httpOnly cookie.

## Folder Structure

```
backend/
  prisma/       schema, migrations, seed script
  src/
    routes/       url paths
    controllers/  handle request and response
    services/     the actual logic and database queries
    middlewares/  validation, token check, role check
    utils/        helper functions
frontend/
  src/
    api/          backend calls
    components/   reusable parts (table, stars, navbar)
    context/      logged in user state
    pages/        screens for each role
    routes/       protected routes
```