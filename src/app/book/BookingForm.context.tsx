import { createContext, use } from "react";
import type { BookingFormState } from "./useBookingForm";

// Shares the one useBookingForm() result with the sections, instead of passing it down as props.
export const BookingFormContext = createContext<BookingFormState | null>(null);

export function useBookingFormContext() {
  const bookingForm = use(BookingFormContext);
  if (!bookingForm) {
    throw new Error("useBookingFormContext must be used inside <BookingForm>.");
  }
  return bookingForm;
}
