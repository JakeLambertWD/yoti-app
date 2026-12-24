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
