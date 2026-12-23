# Yoti Hotel Booking

A booking app for a small hotel: guests book a room for a date range, manage their booking (cancel, choose dinner nights) with a confirmation code, and leave a review after their stay.

Built with Next.js, Mantine, and PostgreSQL (accessed via Kysely).

## Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
- [pnpm](https://pnpm.io/installation)
- [Docker](https://docs.docker.com/get-docker/), used to run PostgreSQL locally

## Getting started

```bash
# 1. Install dependencies
pnpm install

# 2. Create your local environment file
cp .env.example .env

# 3. Start PostgreSQL in Docker (waits until it is ready)
pnpm db:up

# 4. Create the tables and seed the rooms
pnpm db:migrate

# 5. Start the app
pnpm dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Database

PostgreSQL runs in Docker using [docker-compose.yml](docker-compose.yml). It is exposed on port **5433** (not the default 5432) to avoid clashing with any other Postgres you may have running. Data is kept in a Docker volume, so it survives restarts.

The connection string is read from `DATABASE_URL` in `.env`:

```
DATABASE_URL=postgres://yoti:yoti@localhost:5433/yoti
```

### Commands

| Command | What it does |
|---|---|
| `pnpm db:up` | Start the database container |
| `pnpm db:migrate` | Apply all pending migrations |
| `pnpm db:rollback` | Undo the most recent migration |
| `pnpm db:codegen` | Regenerate TypeScript types in `src/db/types.ts` from the database |

To stop the database, run `docker compose down`. To also delete all data and start fresh, run `docker compose down -v`, then `pnpm db:up` and `pnpm db:migrate`.

### Changing the schema

1. Add a migration file in [migrations/](migrations/) (or run `pnpm kysely migrate make <name>`).
2. Run `pnpm db:migrate`.
3. Run `pnpm db:codegen` and commit the updated `src/db/types.ts` along with the migration.

To connect with `psql`:

```bash
docker compose exec postgres psql -U yoti -d yoti
```
