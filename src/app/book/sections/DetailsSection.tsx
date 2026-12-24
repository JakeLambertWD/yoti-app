import { Button, Paper, Stack, Text, TextInput, Title } from "@mantine/core";
import { useBookingFormContext } from "../BookingForm.context";

export function DetailsSection() {
  const { form, saving, saveError, confirm } = useBookingFormContext();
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
        {saveError && (
          <Text fz="sm" c="red.5">
            {saveError}
          </Text>
        )}
        <Button fullWidth size="md" mt="xs" loading={saving} onClick={confirm}>
          Confirm booking
        </Button>
      </Stack>
    </Paper>
  );
}
