import {
  Button,
  Container,
  Group,
  Paper,
  Rating,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import dayjs from "dayjs";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { getDinnerCounts, getReviews, type ReviewSort } from "@/db/bookings";

export const metadata: Metadata = {
  title: "Admin · Yoti Hotel",
};

const SORTS: { value: ReviewSort; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "best", label: "Best" },
  { value: "worst", label: "Worst" },
];

const RANGES = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "all", label: "All time" },
];

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Container size="sm" py="md">
      <Stack gap="lg">
        <Title order={1}>Admin</Title>

        <Title order={2} fz="lg">
          Dinner schedule
        </Title>
        {/* The counts change with every booking, so they load on each visit rather than in the prebuilt page. */}
        <Suspense>
          <DinnerCounts />
        </Suspense>

        <Title order={2} fz="lg" mt="md">
          Reviews
        </Title>
        <Suspense>
          <Reviews searchParams={searchParams} />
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

// The sort and range come from the URL, e.g. /admin?sort=best&range=30
async function Reviews({
  searchParams,
}: Pick<PageProps<"/admin">, "searchParams">) {
  const params = await searchParams;
  const sort = SORTS.find((s) => s.value === params.sort)?.value ?? "latest";
  const range = RANGES.find((r) => r.value === params.range)?.value ?? "all";
  const reviews = await getReviews(
    sort,
    range === "all" ? null : Number(range),
  );

  return (
    <Stack gap="sm">
      <Group gap="xs">
        {SORTS.map((s) => (
          <Button
            key={s.value}
            component="a"
            href={`/admin?sort=${s.value}&range=${range}`}
            size="xs"
            variant={s.value === sort ? "filled" : "default"}
          >
            {s.label}
          </Button>
        ))}
      </Group>
      <Group gap="xs">
        {RANGES.map((r) => (
          <Button
            key={r.value}
            component="a"
            href={`/admin?sort=${sort}&range=${r.value}`}
            size="xs"
            variant={r.value === range ? "filled" : "default"}
          >
            {r.label}
          </Button>
        ))}
      </Group>

      {reviews.length === 0 && (
        <Text c="dimmed">No reviews in this time range.</Text>
      )}
      {reviews.map((review) => (
        <Paper key={review.id} withBorder p="md">
          <Group justify="space-between">
            <Rating value={review.rating} readOnly />
            <Text fz="sm" c="dimmed">
              {dayjs(review.date).format("D MMM YYYY")}
            </Text>
          </Group>
          <Text mt="xs">{review.comment}</Text>
          <Text fz="sm" c="dimmed" mt="xs">
            {review.fullName} · {review.roomName}
          </Text>
        </Paper>
      ))}
    </Stack>
  );
}
