"use client";

import { Anchor, Box, Button, Container, Group, Text } from "@mantine/core";
import Image from "next/image";
import { usePathname } from "next/navigation";

const links = [
  { href: "/book", label: "Book a stay" },
  { href: "/manage", label: "Manage booking" },
  { href: "/review", label: "Leave a review" },
];

export function NavigationBar() {
  const pathname = usePathname();

  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      style={{
        zIndex: 100,
        background: "rgba(26, 27, 30, 0.85)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--mantine-color-dark-4)",
      }}
    >
      <Container size="md" py="sm">
        <Group justify="space-between" gap="md">
          <Anchor href="/book" underline="never" c="white">
            <Group gap="sm" wrap="nowrap">
              <Image src="/icon.svg" alt="" width={36} height={36} />
              <Text fw={700} fz="lg" ff="heading" lh={1}>
                Yoti Hotel
              </Text>
            </Group>
          </Anchor>
          <Group component="nav" gap={4}>
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Button
                  key={link.href}
                  component="a"
                  href={link.href}
                  variant={active ? "light" : "subtle"}
                  color={active ? undefined : "gray"}
                  radius="xl"
                  fw={active ? 600 : 500}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Button>
              );
            })}
          </Group>
        </Group>
      </Container>
    </Box>
  );
}
