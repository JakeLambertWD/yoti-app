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
