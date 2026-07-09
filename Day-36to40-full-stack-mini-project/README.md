# Rental Scout Full-Stack v1

Week 8 Day 36 mini capstone starter.

## MVP Scope

Users can browse rental records from PostgreSQL, view details, sign up, log in, save favorites, submit rental requests, and use a private dashboard. Admin users can create, read, update, and delete rental records.

## Database Setup

Create the database in PostgreSQL:

```bash
createdb rental_scout
```

Run the schema and seed files:

```bash
psql -d rental_scout -f server/schema.sql
psql -d rental_scout -f server/seed.sql
```

Seed admin login:

```text
admin@rentalscout.test
admin123
```

## Run The App

Start the backend:

```bash
npm run server
```

Start the React frontend in another terminal:

```bash
npm run dev
```

## Main Files

- `server/schema.sql`: database tables
- `server/seed.sql`: starting rental data and admin user
- `server/index.js`: Express routes and auth checks
- `src/App.jsx`: React pages and API calls
