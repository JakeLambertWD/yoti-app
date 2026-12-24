import { DATE_FORMAT } from "./BookingForm.constants";
import type { NewBooking, Room } from "./BookingForm.types";

export function isValidBooking(booking: NewBooking, room: Room) {
  const { checkIn, checkOut, guests, fullName, email } = booking;

  const validDates =
    DATE_FORMAT.test(checkIn) &&
    DATE_FORMAT.test(checkOut) &&
    checkIn < checkOut;
  const validGuests =
    Number.isInteger(guests) && guests >= 1 && guests <= room.capacity;
  const validDetails = fullName.trim() !== "" && email.includes("@");

  return validDates && validGuests && validDetails;
}

// 8 random letters and numbers, e.g. "3F9A1C0B"
export function createConfirmationCode() {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase();
}
