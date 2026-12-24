# Yoti Hotel Booking

A booking app for a small hotel with three rooms. Guests book a room for a date range and get a confirmation code. With that code they can manage their booking (choose dinner nights, leave a review, cancel). Admins can see how many dinners to prepare and read reviews.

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

`pnpm build` also needs the database running, because the booking page reads the rooms while it is built.

## Pages

| Page | What it does |
|---|---|
| `/book` | Pick dates, a room, the number of guests and your details, then confirm to get a confirmation code. `/` redirects here. |
| `/manage` | Enter a confirmation code to see the booking, tick the evenings you'll have dinner, leave a review, or cancel. |
| `/admin` | How many dinners to prepare today and tomorrow, and the latest, best or worst reviews by time range. Not linked in the navbar. |

### API

`GET /api/bookings/[code]` returns a booking (room, dates, guests, name and dinner dates) as JSON, or a 404 if there's no booking with that code. Saving data (creating a booking, reviews, dinners and cancelling) uses server actions in `src/app/book/actions.ts` and `src/app/manage/actions.ts`.

## Database

PostgreSQL runs in Docker using [docker-compose.yml](docker-compose.yml). It is exposed on port **5433** (not the default 5432) to avoid clashing with any other Postgres you may have running. Data is kept in a Docker volume, so it survives restarts.

The connection string is read from `DATABASE_URL` in `.env`:

```
DATABASE_URL=postgres://yoti:yoti@localhost:5433/yoti
```

### Tables

| Table | What it holds |
|---|---|
| `rooms` | The hotel's three rooms and how many guests each can take. Seeded by the first migration. |
| `bookings` | One row per booking: confirmation code, room, check-in and check-out dates, guests, name, email, and the evenings with dinner (`dinner_dates`). |
| `reviews` | A rating (1–5) and comment, linked to a booking. |

Rules the database enforces:

- A room can't be booked twice for the same night. Checking out and checking in on the same day is allowed.
- Each booking can have only one review.
- Cancelling a booking deletes it, along with its review, which frees the room for those dates.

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

## Known limitations

- `/admin` has no login, so anyone with the link can open it.
- The room list on `/book` shows every room, even ones already booked for the chosen dates. A double booking is refused when the guest presses Confirm, with a message to pick another room or dates.
- "Today" and "tomorrow" on the dinner schedule use the database's clock, which is UTC.

## Possible improvements

### Booking

- Only show rooms that are free for the picked dates.
- Email the guest their confirmation code, so they don't lose it.
- Show more about each room, such as photos and a price.

### Managing a booking

- Only allow a review after the stay has ended.
- Hide the review form once the booking has been reviewed.
- Stop guests cancelling or changing dinners after their stay has started.
- Use a proper pop-up to confirm cancelling, instead of the browser's own box.
- Show a loading spinner on the Find booking, Save dinners and Submit review buttons.

### Admin

- Add a login, so only staff can open `/admin`.
- Show which bookings are having dinner, not just the total.
- Let admins see more than 10 reviews.

### Security

- Make confirmation codes longer, so they're harder to guess.
- Limit how many codes someone can try, to stop guessing.

### Reliability

- Show a friendly error page if the database is down.
- Use the hotel's time zone for "today", instead of UTC.
- Keep cancelled bookings (marked as cancelled) instead of deleting them, so there's a record.

### Code quality

- Add tests for the booking, review, dinner and cancel flows.
- Run lint, type checks and the build automatically on GitHub for every push.
- Split `src/db/bookings.ts` into smaller files, such as `reviews.ts` and `dinners.ts`.
