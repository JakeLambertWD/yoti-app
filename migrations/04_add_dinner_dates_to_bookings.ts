import { type Kysely, sql } from "kysely";

// Adds the evenings the guest will have dinner at the hotel to each booking
export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable("bookings")
    .addColumn("dinner_dates", sql`date[]`, (col) =>
      col.notNull().defaultTo(sql`'{}'`),
    )
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.alterTable("bookings").dropColumn("dinner_dates").execute();
}
