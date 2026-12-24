import { useState } from "react";

type Booking = {
  code: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
};

// State and logic for the manage page: the code typed in and the booking it finds.
export function useManageBooking() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function findBooking() {
    setBooking(null);
    setError(null);
    const response = await fetch(
      `/api/bookings/${encodeURIComponent(code.trim())}`,
    );
    const result = await response.json();
    if (response.ok) setBooking(result);
    else setError(result.error ?? "Something went wrong. Please try again.");
  }

  return { code, setCode, booking, error, findBooking };
}
