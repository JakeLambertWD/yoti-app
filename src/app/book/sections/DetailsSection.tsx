import { Button, Paper, Stack, TextInput, Title } from "@mantine/core";
import { useBookingFormContext } from "../BookingForm.context";

export function DetailsSection() {
  const { form, confirm } = useBookingFormContext();
  console.log(form.values);

  return (
    <Paper component="section" withBorder p="lg" radius="lg">
      <Title order={2} fz="lg" mb="md">
        Your details
      </Title>
      <Stack gap="md">
        <TextInput
          label="Full name"
          placeholder="e.g. Alex Morgan"
          autoComplete="name"
          {...form.getInputProps("fullName")}
        />
        <TextInput
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...form.getInputProps("email")}
        />
        <Button fullWidth size="md" mt="xs" onClick={confirm}>
          Confirm booking
        </Button>
      </Stack>
    </Paper>
  );
}
