export type Room = {
  id: number;
  name: string;
  capacity: number;
};

export type DateRange = [string | null, string | null];

// Everything the guest fills in on the booking form.
export type BookingFormValues = {
  stayDates: DateRange;
  roomId: number | null;
  guests: number;
  fullName: string;
  email: string;
};

// The booking details sent to the server when the guest confirms.
export type NewBooking = {
  checkIn: string;
  checkOut: string;
  roomId: number;
  guests: number;
  fullName: string;
  email: string;
};

export type CreateBookingResult = { code: string } | { error: string };
