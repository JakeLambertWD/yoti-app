"use client";

import { Grid, Stack } from "@mantine/core";
import { Suspense } from "react";
import { BookingConfirmation } from "./BookingConfirmation";
import { BookingFormContext } from "./BookingForm.context";
import type { Room } from "./BookingForm.types";
import { DatesSection } from "./sections/DatesSection";
import { DetailsSection } from "./sections/DetailsSection";
import { RoomSection } from "./sections/RoomSection";
import { useBookingForm } from "./useBookingForm";

export function BookingForm({ rooms }: { rooms: Room[] }) {
  const bookingForm = useBookingForm(rooms);

  return (
    <BookingFormContext value={bookingForm}>
      {bookingForm.confirmationCode ? (
        <BookingConfirmation />
      ) : (
        <Grid gap="lg" align="flex-start">
          <Grid.Col span={{ base: 12, md: 7 }}>
            {/* The calendar uses today's date, so it renders at request time rather than in the prebuilt page. */}
            <Suspense>
              <DatesSection />
            </Suspense>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap="lg">
              <RoomSection />
              <DetailsSection />
            </Stack>
          </Grid.Col>
        </Grid>
      )}
    </BookingFormContext>
  );
}
