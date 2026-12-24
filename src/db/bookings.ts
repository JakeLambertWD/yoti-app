import { sql } from "kysely";
import { DatabaseError } from "pg";
import type { NewBooking } from "@/app/book/BookingForm.types";
import { db } from ".";

export async function insertBooking(booking: NewBooking, code: string) {
  await db
    .insertInto("bookings")
    .values({
      code,
      room_id: booking.roomId,
      check_in: booking.checkIn,
      check_out: booking.checkOut,
      guests: booking.guests,
      full_name: booking.fullName.trim(),
      email: booking.email.trim(),
    })
    .execute();
}

// True when the bookings_no_double_booking rule refused the booking,
// because the room is already booked on one of those nights.
export function isDoubleBooking(error: unknown) {
  return (
    error instanceof DatabaseError &&
    error.constraint === "bookings_no_double_booking"
  );
}

// The booking with this confirmation code and its room's name, or undefined if there isn't one.
export async function getBooking(code: string) {
  return db
    .selectFrom("bookings")
    .innerJoin("rooms", "rooms.id", "bookings.room_id")
    .select([
      "bookings.code",
      "rooms.name as roomName",
      // as text, so the dates stay YYYY-MM-DD instead of turning into times
      sql<string>`bookings.check_in::text`.as("checkIn"),
      sql<string>`bookings.check_out::text`.as("checkOut"),
      "bookings.guests",
      "bookings.full_name as fullName",
      sql<string[]>`bookings.dinner_dates::text[]`.as("dinnerDates"),
    ])
    .where("bookings.code", "=", code.trim().toUpperCase())
    .executeTakeFirst();
}

// Saves a review for the booking with this code. Returns false if there's no such booking.
export async function insertReview(
  code: string,
  rating: number,
  comment: string,
) {
  const booking = await db
    .selectFrom("bookings")
    .select("id")
    .where("code", "=", code.trim().toUpperCase())
    .executeTakeFirst();
  if (!booking) return false;

  await db
    .insertInto("reviews")
    .values({ booking_id: booking.id, rating, comment: comment.trim() })
    .execute();
  return true;
}

// True when the booking already has a review, so this one was refused.
export function isAlreadyReviewed(error: unknown) {
  return (
    error instanceof DatabaseError &&
    error.constraint === "reviews_booking_id_key"
  );
}

// Deletes the booking with this code (and its review). Returns false if there's no such booking.
export async function deleteBooking(code: string) {
  const result = await db
    .deleteFrom("bookings")
    .where("code", "=", code.trim().toUpperCase())
    .executeTakeFirst();
  return result.numDeletedRows > 0;
}

// Replaces the evenings the guest will have dinner at the hotel.
export async function updateDinnerDates(code: string, dinnerDates: string[]) {
  await db
    .updateTable("bookings")
    .set({ dinner_dates: sql<Date[]>`${dinnerDates}::date[]` })
    .where("code", "=", code.trim().toUpperCase())
    .execute();
}

// How many dinners to prepare today and tomorrow: one per guest on each booking having dinner that evening.
export async function getDinnerCounts() {
  return db
    .selectFrom("bookings")
    .select([
      sql<string>`current_date::text`.as("today"),
      sql<string>`(current_date + 1)::text`.as("tomorrow"),
      sql<number>`coalesce(sum(guests) filter (where current_date = any(dinner_dates)), 0)::int`.as(
        "todayCount",
      ),
      sql<number>`coalesce(sum(guests) filter (where current_date + 1 = any(dinner_dates)), 0)::int`.as(
        "tomorrowCount",
      ),
    ])
    .executeTakeFirstOrThrow();
}

export type ReviewSort = "latest" | "best" | "worst";

// Up to 10 reviews, newest/highest/lowest rated first, optionally only from the last few days.
export async function getReviews(sort: ReviewSort, days: number | null) {
  let query = db
    .selectFrom("reviews")
    .innerJoin("bookings", "bookings.id", "reviews.booking_id")
    .innerJoin("rooms", "rooms.id", "bookings.room_id")
    .select([
      "reviews.id",
      "reviews.rating",
      "reviews.comment",
      sql<string>`reviews.created_at::date::text`.as("date"),
      "bookings.full_name as fullName",
      "rooms.name as roomName",
    ]);

  if (days) {
    query = query.where(
      "reviews.created_at",
      ">=",
      sql<Date>`now() - make_interval(days => ${days})`,
    );
  }
  if (sort === "best") query = query.orderBy("reviews.rating", "desc");
  if (sort === "worst") query = query.orderBy("reviews.rating", "asc");

  return query.orderBy("reviews.created_at", "desc").limit(10).execute();
}
