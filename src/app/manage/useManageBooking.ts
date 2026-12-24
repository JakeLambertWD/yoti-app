import dayjs from "dayjs";
import { useState } from "react";
import { addReview, cancelBooking, saveDinners } from "./actions";

type Booking = {
  code: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  dinnerDates: string[];
};

// State and logic for the manage page: finding a booking by its code, choosing dinners, reviewing it and cancelling it.
export function useManageBooking() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cancelled, setCancelled] = useState(false);

  const [dinnerDates, setDinnerDates] = useState<string[]>([]);
  const [dinnerError, setDinnerError] = useState<string | null>(null);
  const [dinnersSaved, setDinnersSaved] = useState(false);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState(false);

  async function findBooking() {
    setBooking(null);
    setError(null);
    setCancelled(false);
    setReviewed(false);
    const response = await fetch(
      `/api/bookings/${encodeURIComponent(code.trim())}`,
    );
    const result = await response.json();
    if (response.ok) {
      setBooking(result);
      setDinnerDates(result.dinnerDates);
      setDinnersSaved(false);
    } else setError(result.error ?? "Something went wrong. Please try again.");
  }

  function chooseDinners(dates: string[]) {
    setDinnerDates(dates);
    setDinnersSaved(false);
  }

  async function saveDinnerDates() {
    if (!booking) return;
    const result = await saveDinners(booking.code, dinnerDates);
    setDinnerError(result.error);
    if (!result.error) setDinnersSaved(true);
  }

  async function saveReview() {
    if (!booking) return;
    const result = await addReview(booking.code, rating, comment);
    setReviewError(result.error);
    if (!result.error) setReviewed(true);
  }

  async function cancel() {
    if (!booking) return;
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;
    const result = await cancelBooking(booking.code);
    if (result.error) {
      setError(result.error);
      return;
    }
    setBooking(null);
    setCancelled(true);
  }

  return {
    code,
    setCode,
    booking,
    error,
    findBooking,
    nights: booking ? getStayNights(booking.checkIn, booking.checkOut) : [],
    dinnerDates,
    chooseDinners,
    dinnerError,
    dinnersSaved,
    saveDinnerDates,
    rating,
    setRating,
    comment,
    setComment,
    reviewError,
    reviewed,
    saveReview,
    cancelled,
    cancel,
  };
}

// Each night of the stay as YYYY-MM-DD: from check-in up to the night before check-out.
function getStayNights(checkIn: string, checkOut: string) {
  const nights: string[] = [];
  for (
    let night = dayjs(checkIn);
    night.isBefore(checkOut);
    night = night.add(1, "day")
  ) {
    nights.push(night.format("YYYY-MM-DD"));
  }
  return nights;
}
