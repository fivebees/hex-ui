export type ThemePalette = {
  name: string;
  label: string;
  values: Record<string, string>;
};

export const themePalettes: ThemePalette[] = [
  {
    name: "honey",
    label: "Honey Neutral",
    values: {
      background: "#fbfaf7",
      foreground: "#17130a",
      surface: "#ffffff",
      "surface-strong": "#f4efe3",
      muted: "#eee7d8",
      "muted-foreground": "#6f6553",
      primary: "#d69200",
      "primary-foreground": "#1f1600",
      accent: "#335c67",
      "accent-foreground": "#f6fbfc",
      success: "#2f855a",
      warning: "#d97706",
      danger: "#dc2626",
      "chart-1": "#d69200",
      "chart-2": "#335c67",
      "chart-3": "#2f855a",
      "chart-4": "#7c3aed",
      "chart-5": "#dc2626",
    },
  },
  {
    name: "solver",
    label: "Solver Demo",
    values: {
      background: "#3f3f3f",
      foreground: "#040116",
      surface: "#f7f7f7",
      "surface-strong": "#565656",
      muted: "#b1b0b7",
      "muted-foreground": "#565656",
      primary: "#c4f913",
      "primary-foreground": "#040116",
      accent: "#3b07ed",
      "accent-foreground": "#f7f7f7",
      success: "#00aa30",
      warning: "#ca8a04",
      danger: "#ed1d4f",
      "chart-1": "#c4f913",
      "chart-2": "#3b07ed",
      "chart-3": "#00aa30",
      "chart-4": "#ed1d4f",
      "chart-5": "#565656",
    },
  },
];
