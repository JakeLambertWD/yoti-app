import { useState } from "react";
import { addReview, cancelBooking } from "./actions";

type Booking = {
  code: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
};

// State and logic for the manage page: finding a booking by its code, reviewing it and cancelling it.
export function useManageBooking() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cancelled, setCancelled] = useState(false);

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
    if (response.ok) setBooking(result);
    else setError(result.error ?? "Something went wrong. Please try again.");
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
