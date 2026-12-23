import { createTheme } from "@mantine/core";

export const theme = createTheme({
  primaryColor: "teal",
  primaryShade: { light: 6, dark: 9 },
  fontFamily: "var(--font-inter), system-ui, sans-serif",
  headings: {
    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
    fontWeight: "600",
  },
  defaultRadius: "md",
});
