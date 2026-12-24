import { type Kysely, sql } from "kysely";

// Creates the reviews table: one review per booking
export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable("reviews")
    .addColumn("id", "serial", (col) => col.primaryKey())
    // unique, so a booking can only be reviewed once
    .addColumn("booking_id", "integer", (col) =>
      col.notNull().unique().references("bookings.id").onDelete("cascade"),
    )
    .addColumn("rating", "integer", (col) =>
      col.notNull().check(sql`rating between 1 and 5`),
    )
    .addColumn("comment", "text", (col) => col.notNull())
    .addColumn("created_at", "timestamptz", (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable("reviews").execute();
}
