import { type Kysely, sql } from "kysely";

// Creates the bookings table
export async function up(db: Kysely<unknown>): Promise<void> {
  // lets the no-overlap rule below compare room ids and date ranges together
  await sql`create extension if not exists btree_gist`.execute(db);

  await db.schema
    .createTable("bookings")
    .addColumn("id", "serial", (col) => col.primaryKey())
    .addColumn("code", "text", (col) => col.notNull().unique())
    .addColumn("room_id", "integer", (col) =>
      col.notNull().references("rooms.id"),
    )
    .addColumn("check_in", "date", (col) => col.notNull())
    .addColumn("check_out", "date", (col) => col.notNull())
    .addColumn("guests", "integer", (col) =>
      col.notNull().check(sql`guests > 0`),
    )
    .addColumn("full_name", "text", (col) => col.notNull())
    .addColumn("email", "text", (col) => col.notNull())
    .addColumn("created_at", "timestamptz", (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addCheckConstraint(
      "bookings_check_out_after_check_in",
      sql`check_out > check_in`,
    )
    .execute();

  // stops a room being booked twice for the same night;
  // checking out and checking in on the same day is allowed
  await sql`
    alter table bookings
    add constraint bookings_no_double_booking
    exclude using gist (room_id with =, daterange(check_in, check_out) with &&)
  `.execute(db);
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable("bookings").execute();
}
