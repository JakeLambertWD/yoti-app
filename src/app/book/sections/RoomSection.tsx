import {
  Group,
  NumberInput,
  Paper,
  Radio,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useBookingFormContext } from "../BookingForm.context";

export function RoomSection() {
  const { rooms, room, form, chooseRoom } = useBookingFormContext();

  return (
    <Paper component="section" withBorder p="lg" radius="lg">
      <Title order={2} fz="lg" mb="md">
        Free rooms
      </Title>
      <Stack gap="lg">
        <Radio.Group
          value={room ? String(room.id) : null}
          onChange={(value) => {
            const next = rooms.find((r) => String(r.id) === value);
            if (next) chooseRoom(next);
          }}
          error={form.errors.roomId}
        >
          <Stack gap="xs">
            {rooms.map((r) => (
              <Radio.Card
                key={r.id}
                value={String(r.id)}
                px="md"
                py="sm"
                radius="md"
              >
                <Group justify="space-between" wrap="nowrap">
                  <Group gap="sm" wrap="nowrap">
                    <Radio.Indicator />
                    <Text fw={600}>{r.name}</Text>
                  </Group>
                  <Text fz="sm" c="dimmed">
                    Up to {r.capacity}
                  </Text>
                </Group>
              </Radio.Card>
            ))}
          </Stack>
        </Radio.Group>

        <NumberInput
          label="Guests"
          description={room ? undefined : "Choose a room first."}
          disabled={!room}
          min={1}
          max={room?.capacity ?? 1}
          clampBehavior="strict"
          allowDecimal={false}
          value={form.values.guests}
          onChange={(value) =>
            form.setFieldValue("guests", typeof value === "number" ? value : 1)
          }
        />
      </Stack>
    </Paper>
  );
}
