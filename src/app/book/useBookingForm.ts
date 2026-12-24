import { isEmail, isNotEmpty, useForm } from "@mantine/form";
import { useState } from "react";
import { createBooking } from "./actions";
import { INITIAL_BOOKING_VALUES } from "./BookingForm.constants";
import type { BookingFormValues, Room } from "./BookingForm.types";

// State and logic for the booking form: the form itself, the chosen room, and saving the booking.
export function useBookingForm(rooms: Room[]) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  // set once the booking is saved
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);
  const form = useForm<BookingFormValues>({
    mode: "controlled",
    initialValues: INITIAL_BOOKING_VALUES,
    validate: {
      stayDates: ([checkIn, checkOut]) =>
        checkIn && checkOut ? null : "Choose your check-in and check-out dates",
      roomId: isNotEmpty("Choose a room"),
      fullName: isNotEmpty("Enter your full name"),
      email: isEmail("Enter a valid email"),
    },
  });
  const { guests } = form.values;
  const room = rooms.find((r) => r.id === form.values.roomId) ?? null;

  function chooseRoom(next: Room) {
    form.setFieldValue("roomId", next.id);
    form.setFieldValue("guests", Math.min(guests, next.capacity));
  }

  async function confirm() {
    if (form.validate().hasErrors) return;
    const { stayDates, roomId, fullName, email } = form.values;
    const [checkIn, checkOut] = stayDates;
    if (!checkIn || !checkOut || !roomId) return;

    setSaving(true);
    setSaveError(null);
    try {
      const result = await createBooking({
        checkIn,
        checkOut,
        roomId,
        guests,
        fullName,
        email,
      });
      if ("error" in result) setSaveError(result.error);
      else setConfirmationCode(result.code);
    } catch {
      setSaveError("We couldn't save your booking. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return {
    rooms,
    form,
    room,
    saving,
    saveError,
    confirmationCode,
    chooseRoom,
    confirm,
  };
}

export type BookingFormState = ReturnType<typeof useBookingForm>;
