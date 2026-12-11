"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { MetricCard } from "@/components/MetricCard";
import { ScenarioTable } from "@/components/ScenarioTable";
import { reportMetrics, scenarioRows } from "@/fixtures/report";
import { themePalettes } from "@/tokens/palettes";

export default function Home() {
  const [paletteName, setPaletteName] = useState(themePalettes[0].name);
  const [primary, setPrimary] = useState(themePalettes[0].values.primary);

  const palette = useMemo(
    () => themePalettes.find((item) => item.name === paletteName) ?? themePalettes[0],
    [paletteName],
  );

  const themeStyle = {
    ...Object.fromEntries(
      Object.entries(palette.values).map(([key, value]) => [`--${key}`, value]),
    ),
    "--primary": primary,
  } as CSSProperties;

  return (
    <main className="min-h-screen bg-[var(--background)] p-6 text-[var(--foreground)]" style={themeStyle}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <p className="text-sm">
          <a className="underline" href="/portal?view=klienci&role=admin&mode=light&theme=fivebees">
            Portal klienta
          </a>
        </p>
        <header className="rounded-[2rem] bg-[var(--surface)] p-6 shadow-sm md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Hex UI
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-[1fr_320px] md:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                Brand-agnostic components for energy analysis dashboards.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-foreground)]">
                This showcase validates reusable components, responsive behavior, and tokenized
                color palettes before client and product apps consume them.
              </p>
            </div>
            <section className="rounded-3xl bg-[var(--surface-strong)] p-4">
              <label className="text-sm font-medium text-[var(--muted-foreground)]">
                Palette
                <select
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                  value={paletteName}
                  onChange={(event) => {
                    const next = event.target.value;
                    const nextPalette = themePalettes.find((item) => item.name === next);
                    setPaletteName(next);
                    setPrimary(nextPalette?.values.primary ?? primary);
                  }}
                >
                  {themePalettes.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-4 block text-sm font-medium text-[var(--muted-foreground)]">
                Primary accent
                <input
                  className="mt-2 h-11 w-full cursor-pointer rounded-2xl"
                  type="color"
                  value={primary}
                  onChange={(event) => setPrimary(event.target.value)}
                />
              </label>
            </section>
          </div>
        </header>

        <section className="rounded-[2rem] bg-[var(--surface)] p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              Buttons
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">Solver component library start.</h2>
            <p className="max-w-3xl text-sm leading-6 text-[var(--muted-foreground)]">
              Figma type, color, device, stroke, and text color map to component variants.
              Animation and inactive examples are treated as interaction states.
            </p>
          </div>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_320px]">
            <div className="grid gap-6">
              <div className="flex flex-wrap items-center gap-4">
                <Button motion="emphasized">Button</Button>
                <Button size="mobile">Button</Button>
                <Button variant="secondary" tone="full" motion="emphasized">
                  Button
                </Button>
                <Button variant="hyperlink" tone="purple" motion="emphasized" href="#buttons">
                  Button
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="tertiary" tone="lime" aria-label="Open" />
                <Button variant="arrow-right" tone="purple" aria-label="Next" />
                <Button variant="arrow-left" tone="purple" aria-label="Previous" />
                <Button variant="arrow-right" tone="muted" disabled aria-label="Next unavailable" />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="tag" tone="purple" motion="none">
                  Button
                </Button>
                <Button variant="tag" tone="purple" motion="emphasized">
                  Button
                </Button>
                <Button variant="tag" tone="success" trend="down">
                  Tagline
                </Button>
                <Button variant="tag" tone="danger" trend="up">
                  Tagline
                </Button>
                <Button variant="tag" tone="muted" trend="up" disabled>
                  Tagline
                </Button>
                <Button variant="tagline">Nagłówek pomocniczy</Button>
                <Button variant="tag" trend="up">
                  +12%
                </Button>
                <Button variant="tag" trend="down">
                  −4%
                </Button>
                <Button variant="tag" trend="neutral">
                  0,0%
                </Button>
              </div>
            </div>

            <div className="rounded-3xl bg-[var(--surface-strong)] p-4 text-sm text-[var(--muted-foreground)]">
              <p className="font-semibold text-[var(--foreground)]">Figma mapping</p>
              <p className="mt-3">
                Variants: <span className="font-medium">primary, secondary, hyperlink, tertiary, tag, arrows</span>.
              </p>
              <p className="mt-2">
                States: <span className="font-medium">default, hover, active, focus-visible, inactive/disabled, emphasized motion</span>.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {reportMetrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <ScenarioTable
          title="Scenario comparison"
          description="Dummy Solver-like data keeps component behavior realistic until API documentation is available."
          rows={scenarioRows}
        />

        <div className="grid gap-4 md:grid-cols-5">
          {["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"].map((token) => (
            <div key={token} className="rounded-3xl bg-[var(--surface)] p-4 shadow-sm">
              <div
                className="h-20 rounded-2xl"
                style={{ backgroundColor: `var(--${token})` }}
              />
              <p className="mt-3 text-sm font-medium text-[var(--muted-foreground)]">{token}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
