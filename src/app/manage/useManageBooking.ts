import { useState } from "react";
import { addReview } from "./actions";

type Booking = {
  code: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
};

// State and logic for the manage page: finding a booking by its code, and reviewing it.
export function useManageBooking() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState(false);

  async function findBooking() {
    setBooking(null);
    setError(null);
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
  };
}
