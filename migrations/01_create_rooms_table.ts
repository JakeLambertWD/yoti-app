import { type Generated, type Kysely, sql } from "kysely";

type Database = {
  rooms: {
    id: Generated<number>;
    name: string;
    capacity: number;
  };
};

// Creates the rooms table
export async function up(db: Kysely<Database>): Promise<void> {
  await db.schema
    .createTable("rooms")
    .addColumn("id", "serial", (col) => col.primaryKey())
    .addColumn("name", "text", (col) => col.notNull().unique())
    .addColumn("capacity", "integer", (col) =>
      col.notNull().check(sql`capacity > 0`),
    )
    .execute();

  // adds the hotel's three rooms
  await db
    .insertInto("rooms")
    .values([
      { name: "Basic", capacity: 2 },
      { name: "Harbour View", capacity: 3 },
      { name: "The Loft", capacity: 4 },
    ])
    .execute();
}

export async function down(db: Kysely<Database>): Promise<void> {
  await db.schema.dropTable("rooms").execute();
}
