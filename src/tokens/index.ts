/** Nazwy kontraktu. Komponenty portalu czytają warstwę semantyczną. */

export const semanticTokens = [
  "--bg",
  "--fg",
  "--accent",
  "--raised",
  "--sub",
  "--ctl",
  "--div",
  "--danger",
  "--radius-base",
  "--font-sans",
] as const;

/** Nazwy z main. Button, MetricCard, ScenarioTable i Hive dalej ich używają. */
export const legacyTokens = [
  "--background",
  "--foreground",
  "--surface",
  "--surface-strong",
  "--muted",
  "--muted-foreground",
  "--primary",
  "--primary-foreground",
  "--accent",
  "--accent-foreground",
  "--success",
  "--warning",
  "--danger",
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
] as const;

export const componentTokens = ["--tile-border"] as const;

export type SemanticToken = (typeof semanticTokens)[number];
export type LegacyToken = (typeof legacyTokens)[number];
