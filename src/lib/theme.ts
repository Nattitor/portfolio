export type Theme = "light" | "dark";

export const themeCookie = "portfolio-theme";

export const themeColors: Record<Theme, string> = {
  light: "#f6f7fa",
  dark: "#0e111f",
};

export function resolveTheme(value?: string): Theme {
  return value === "dark" ? "dark" : "light";
}
