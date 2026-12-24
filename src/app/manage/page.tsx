"use client";

import {
  Button,
  Checkbox,
  Container,
  Divider,
  Group,
  Paper,
  Rating,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import dayjs from "dayjs";
import { useManageBooking } from "./useManageBooking";

export default function ManagePage() {
  const {
    code,
    setCode,
    booking,
    error,
    findBooking,
    nights,
    dinnerDates,
    chooseDinners,
    dinnerError,
    dinnersSaved,
    saveDinnerDates,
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

              <Divider my="sm" />

              <Checkbox.Group
                label="Dinner at the hotel"
                description="Tick the evenings you'll have dinner with us."
                value={dinnerDates}
                onChange={chooseDinners}
                error={dinnerError}
              >
                <Stack gap="xs" mt="xs">
                  {nights.map((night) => (
                    <Checkbox
                      key={night}
                      value={night}
                      label={dayjs(night).format("ddd D MMM")}
                    />
                  ))}
                </Stack>
              </Checkbox.Group>
              <Group>
                <Button variant="light" onClick={saveDinnerDates}>
                  Save dinners
                </Button>
                {dinnersSaved && <Text c="teal.5">Dinners saved.</Text>}
              </Group>

              <Divider my="sm" />

              <Title order={2} fz="lg">
                Leave a review
              </Title>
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
