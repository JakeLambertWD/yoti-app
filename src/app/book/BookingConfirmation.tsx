import { Badge, Paper, Stack, Text, Title } from "@mantine/core";

export function BookingConfirmation() {
  return (
    <Stack gap="lg" maw={560}>
      <Title order={1}>Booking confirmed</Title>
      <Paper withBorder p="lg">
        <Text fz="sm" c="dimmed">
          Your booking confirmation code
        </Text>
        <Badge mt="xs" size="lg" variant="light" color="gray">
          Not saved yet
        </Badge>
        <Text fz="sm" c="dimmed" mt="xs">
          Bookings aren&apos;t saved to the database yet, so there&apos;s no
          code to show.
        </Text>
      </Paper>
    </Stack>
  );
}
