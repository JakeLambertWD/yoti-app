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
    ])
    .where("bookings.code", "=", code.trim().toUpperCase())
    .executeTakeFirst();
}
