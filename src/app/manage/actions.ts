"use server";

import {
  deleteBooking,
  getBooking,
  insertReview,
  isAlreadyReviewed,
  updateDinnerDates,
} from "@/db/bookings";

type AddReviewResult = { error: string | null };

// Saves the guest's review of their booking, or returns a message to show them.
export async function addReview(
  code: string,
  rating: number,
  comment: string,
): Promise<AddReviewResult> {
  // Anyone can call this action directly, so check the details again here.
  const validRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
  if (!validRating || !comment.trim()) {
    return { error: "Please give a rating and write a comment." };
  }

  try {
    const saved = await insertReview(code, rating, comment);
    if (!saved) return { error: "No booking found with that code." };
    return { error: null };
  } catch (error) {
    if (isAlreadyReviewed(error)) {
      return { error: "You've already reviewed this booking." };
    }
    console.error("Couldn't save review", error);
    return { error: "We couldn't save your review. Please try again." };
  }
}

// Cancels the booking by deleting it, or returns a message to show the guest.
export async function cancelBooking(
  code: string,
): Promise<{ error: string | null }> {
  try {
    const deleted = await deleteBooking(code);
    if (!deleted) return { error: "No booking found with that code." };
    return { error: null };
  } catch (error) {
    console.error("Couldn't cancel booking", error);
    return { error: "We couldn't cancel your booking. Please try again." };
  }
}

// Saves which evenings of the stay the guest will have dinner, or returns a message to show them.
export async function saveDinners(
  code: string,
  dinnerDates: string[],
): Promise<{ error: string | null }> {
  const booking = await getBooking(code);
  if (!booking) return { error: "No booking found with that code." };

  // Dinner is only on the nights of the stay: from check-in up to the night before check-out.
  const duringStay = dinnerDates.every(
    (date) => date >= booking.checkIn && date < booking.checkOut,
  );
  if (!duringStay)
    return { error: "Dinner can only be on the nights of your stay." };

  try {
    await updateDinnerDates(code, dinnerDates);
    return { error: null };
  } catch (error) {
    console.error("Couldn't save dinners", error);
    return { error: "We couldn't save your dinners. Please try again." };
  }
}
