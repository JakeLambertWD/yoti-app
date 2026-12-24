import type { BookingFormValues } from "./BookingForm.types";

// Starting values for the booking form, before the guest picks anything.
export const INITIAL_BOOKING_VALUES: BookingFormValues = {
  stayDates: [null, null],
  roomId: null,
  guests: 1,
  fullName: "",
  email: "",
};

// A date written as YYYY-MM-DD, e.g. 2027-01-10
export const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;
