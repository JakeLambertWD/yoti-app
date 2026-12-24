import { Container } from "@mantine/core";
import type { Metadata } from "next";
import { getRooms } from "@/db/rooms";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book a stay · Yoti Hotel",
};

export default async function BookPage() {
  const rooms = await getRooms();

  return (
    <Container size="lg" py='md'>
      <BookingForm rooms={rooms} />
    </Container>
  );
}
