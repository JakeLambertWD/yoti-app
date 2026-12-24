import { isEmail, isNotEmpty, useForm } from "@mantine/form";
import { useState } from "react";
import { INITIAL_BOOKING_VALUES } from "./BookingForm.constants";
import type { BookingFormValues, Room } from "./BookingForm.types";

// State and logic for the booking form: the form itself, the chosen room, and confirming.
export function useBookingForm(rooms: Room[]) {
  const [confirmed, setConfirmed] = useState(false);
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

  function confirm() {
    if (form.validate().hasErrors) return;
    setConfirmed(true);
  }

  return { rooms, form, room, confirmed, chooseRoom, confirm };
}

export type BookingFormState = ReturnType<typeof useBookingForm>;
