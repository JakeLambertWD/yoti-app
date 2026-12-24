import {
  Container,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import dayjs from "dayjs";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { getDinnerCounts } from "@/db/bookings";

export const metadata: Metadata = {
  title: "Dinner schedule · Yoti Hotel",
};

export default function AdminPage() {
  return (
    <Container size="xs" py="md">
      <Stack gap="lg">
        <Title order={1}>Dinner schedule</Title>
        {/* The counts change with every booking, so they load on each visit rather than in the prebuilt page. */}
        <Suspense>
          <DinnerCounts />
        </Suspense>
      </Stack>
    </Container>
  );
}

async function DinnerCounts() {
  await connection();
  const { today, tomorrow, todayCount, tomorrowCount } =
    await getDinnerCounts();

  return (
    <SimpleGrid cols={2}>
      <DinnerCount label="Today" date={today} count={todayCount} />
      <DinnerCount label="Tomorrow" date={tomorrow} count={tomorrowCount} />
    </SimpleGrid>
  );
}

function DinnerCount({
  label,
  date,
  count,
}: {
  label: string;
  date: string;
  count: number;
}) {
  return (
    <Paper withBorder p="lg">
      <Text fw={600}>{label}</Text>
      <Text fz="sm" c="dimmed">
        {dayjs(date).format("ddd D MMM")}
      </Text>
      <Text fz={40} fw={700} mt="sm">
        {count}
      </Text>
      <Text fz="sm" c="dimmed">
        {count === 1 ? "dinner" : "dinners"}
      </Text>
    </Paper>
  );
}
