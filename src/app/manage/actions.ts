"use server";

import { deleteBooking, insertReview, isAlreadyReviewed } from "@/db/bookings";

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
