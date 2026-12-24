import { Paper, Stack, Text, Title } from "@mantine/core";
import { useBookingFormContext } from "./BookingForm.context";

export function BookingConfirmation() {
  const { confirmationCode } = useBookingFormContext();

  return (
    <Stack gap="lg" maw={560}>
      <Title order={1}>Booking confirmed</Title>
      <Paper withBorder p="lg">
        <Text fz="sm" c="dimmed">
          Your booking confirmation code
        </Text>
        <Text ff="monospace" fz={32} fw={700} lts={4} mt="xs">
          {confirmationCode}
        </Text>
        <Text fz="sm" c="dimmed" mt="xs">
          Keep this code. You&apos;ll need it to manage your booking or leave a
          review.
        </Text>
      </Paper>
    </Stack>
  );
}
