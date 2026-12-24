"use server";

import { insertBooking, isDoubleBooking } from "@/db/bookings";
import { getRooms } from "@/db/rooms";
import type { CreateBookingResult, NewBooking } from "./BookingForm.types";
import { createConfirmationCode, isValidBooking } from "./BookingForm.utils";

// Saves the booking and returns its confirmation code, or a message to show the guest.
export async function createBooking(
  booking: NewBooking,
): Promise<CreateBookingResult> {
  const rooms = await getRooms();
  const room = rooms.find((r) => r.id === booking.roomId);

  // Anyone can call this action directly, so check the details again here.
  if (!room || !isValidBooking(booking, room)) {
    return {
      error:
        "Some of your booking details aren't valid. Please check them and try again.",
    };
  }

  try {
    const code = createConfirmationCode();
    await insertBooking(booking, code);
    return { code };
  } catch (error) {
    if (isDoubleBooking(error)) {
      return {
        error: `Sorry, ${room.name} has already been booked for some of those nights. Please choose another room or different dates.`,
      };
    }
    console.error("Couldn't save booking", error);
    return { error: "We couldn't save your booking. Please try again." };
  }
}
