/** Paleta portalu klienta. Jasny: róż na offwhite. Ciemny: limonka na offblack.
 *  Komponenty czytają zmienne CSS, nie te stałe.
 */
export const portalPalette = {
  light: {
    bg: "#fdfcf9",
    fg: "#232526",
    accent: "#db1a7a",
    raised: "#f1f0ec",
    sub: "rgba(35,37,38,.14)",
    ctl: "rgba(35,37,38,.55)",
    div: "rgba(35,37,38,.28)",
    danger: "#b3261e",
  },
  dark: {
    bg: "#232526",
    fg: "#fdfcf9",
    accent: "#d8e710",
    raised: "#2c2e2e",
    sub: "rgba(253,252,249,.16)",
    ctl: "rgba(253,252,249,.55)",
    div: "rgba(253,252,249,.3)",
    danger: "#ff7a6b",
  },
} as const;

export type PortalMode = "light" | "dark";

export const portalCssVars = (mode: PortalMode): Record<string, string> => {
  const colors = portalPalette[mode];
  return {
    "--bg": colors.bg,
    "--fg": colors.fg,
    "--accent": colors.accent,
    "--raised": colors.raised,
    "--sub": colors.sub,
    "--ctl": colors.ctl,
    "--div": colors.div,
    "--danger": colors.danger,
  };
};
