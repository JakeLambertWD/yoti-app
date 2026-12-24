import type { BookingFormValues } from "./BookingForm.types";

// Starting values for the booking form, before the guest picks anything.
export const INITIAL_BOOKING_VALUES: BookingFormValues = {
  stayDates: [null, null],
  roomId: null,
  guests: 1,
  fullName: "",
  email: "",
};
