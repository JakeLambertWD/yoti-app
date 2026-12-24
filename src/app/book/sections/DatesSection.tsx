import { Paper, Text, Title } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useBookingFormContext } from "../BookingForm.context";

export function DatesSection() {
  const { form } = useBookingFormContext();
  const { stayDates } = form.values;
  const [checkIn] = stayDates;
  const error = form.errors.stayDates;

  return (
    <Paper component="section" withBorder p="lg" radius="lg">
      <Title order={2} fz="lg">
        Select your dates
      </Title>
      <Text fz="sm" c="dimmed" mt={4} mb="md">
        Pick your check-in day, then your check-out day.
      </Text>
      <DatePicker
        type="range"
        weekendDays={[]}
        numberOfColumns={2}
        defaultDate={checkIn ?? new Date()}
        minDate={new Date()}
        allowSingleDateInRange={false}
        value={stayDates}
        onChange={(dates) => form.setFieldValue("stayDates", dates)}
        size="md"
      />
      {error && (
        <Text fz="sm" c="red.5" mt="sm">
          {error}
        </Text>
      )}
    </Paper>
  );
}
