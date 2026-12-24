"use client";

import {
  Button,
  Container,
  Group,
  Paper,
  Rating,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useManageBooking } from "./useManageBooking";

export default function ManagePage() {
  const {
    code,
    setCode,
    booking,
    error,
    findBooking,
    rating,
    setRating,
    comment,
    setComment,
    reviewError,
    reviewed,
    saveReview,
    cancelled,
    cancel,
  } = useManageBooking();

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

              {reviewed && <Text c="teal.5">Thanks for your review!</Text>}

              {!reviewed && (
                <Stack gap="sm" mt="sm">
                  <Rating value={rating} onChange={setRating} size="lg" />
                  <Textarea
                    label="Comment"
                    placeholder="How was your stay?"
                    value={comment}
                    onChange={(event) => setComment(event.currentTarget.value)}
                    error={reviewError}
                    autosize
                    minRows={3}
                  />
                  <Button onClick={saveReview}>Submit review</Button>
                </Stack>
              )}

              <Button color="red" variant="light" mt="sm" onClick={cancel}>
                Cancel booking
              </Button>
            </Stack>
          </Paper>
        )}

        {cancelled && <Text c="teal.5">Your booking has been cancelled.</Text>}
      </Stack>
    </Container>
  );
}
