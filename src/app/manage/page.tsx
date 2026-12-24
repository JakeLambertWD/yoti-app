"use client";

import {
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useManageBooking } from "./useManageBooking";

export default function ManagePage() {
  const { code, setCode, booking, error, findBooking } = useManageBooking();

  return (
    <Container size="xs" py="md">
      <Stack gap="lg">
        <Title order={1}>Manage your booking</Title>

        <Group align="flex-end">
          <TextInput
            label="Confirmation code"
            placeholder="e.g. 3F9A1C0B"
            value={code}
            onChange={(event) => setCode(event.currentTarget.value)}
            error={error}
            flex={1}
          />
          <Button onClick={findBooking} disabled={!code.trim()}>
            Find booking
          </Button>
        </Group>

        {booking && (
          <Paper withBorder p="lg">
            <Stack gap="xs">
              <Text>Room: {booking.roomName}</Text>
              <Text>Check-in: {booking.checkIn}</Text>
              <Text>Check-out: {booking.checkOut}</Text>
              <Text>Guests: {booking.guests}</Text>
              <Text>Name: {booking.fullName}</Text>
            </Stack>
          </Paper>
        )}
      </Stack>
    </Container>
  );
}
