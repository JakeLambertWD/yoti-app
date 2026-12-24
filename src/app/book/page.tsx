import { Container } from "@mantine/core";
import type { Metadata } from "next";
import { BookingForm } from "./BookingForm";
import type { Room } from "./BookingForm.types";

export const metadata: Metadata = {
  title: "Book a stay · Yoti Hotel",
};

// Placeholder data matching the rooms table, until the UI is wired to the database.
const rooms: Room[] = [
  { id: 1, name: "Basic", capacity: 2 },
  { id: 2, name: "Harbour View", capacity: 3 },
  { id: 3, name: "The Loft", capacity: 4 },
];

export default function BookPage() {
  return (
    <Container size="lg" py='md'>
      <BookingForm rooms={rooms} />
    </Container>
  );
}
