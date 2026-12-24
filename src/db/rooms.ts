import { db } from ".";

// The rooms rarely change, so the result is cached rather than queried on every visit.
export async function getRooms() {
  "use cache";
  return db
    .selectFrom("rooms")
    .select(["id", "name", "capacity"])
    .orderBy("id")
    .execute();
}
