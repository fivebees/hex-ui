# Solver brand guidelines (ingested)

Internal reference captured from the Figma **Brand Guidelines** page.

- Figma: `https://www.figma.com/design/ZIuKeKQ8QHcRMQGxQxR1uZ/SOLVER?node-id=348-684&m=dev`
- Ingested: 2026-04-30
- Scope: colors, typography, icon system parameters, shadows, motif/pattern rules, logo usage rules, plus exported RGB logo PNGs for quick reference.

This document is intentionally **not** a component inventory.

## How to use this in `fivebees-ui`

Treat these values as a **Solver-specific visual baseline**, not as global Fivebees tokens.

When implementing UI, map these colors into semantic tokens (see `docs/agent/theme-map.md`) so customer branding can still override palettes without rewriting components.

## Logos (RGB exports)

Files live in `docs/reference/assets/solver-brand/`:

- `logo-rgb-horizontal-compact.png` (Figma node `348:9028`)
- `logo-rgb-horizontal-claim-305.png` (Figma node `348:1090`)
- `logo-rgb-horizontal-claim-444.png` (Figma node `348:9405`)
- `logo-rgb-horizontal-claim-758-a.png` (Figma node `348:9460`)
- `logo-rgb-horizontal-claim-758-b.png` (Figma node `348:11452`)
- `logo-rgb-vertical-439x502.png` (Figma node `406:1260`)

### Preview

![](assets/solver-brand/logo-rgb-horizontal-compact.png)

![](assets/solver-brand/logo-rgb-horizontal-claim-758-a.png)

![](assets/solver-brand/logo-rgb-vertical-439x502.png)

## Core palette (brand)

Source: Figma frames `348:10227` (“Paleta kolorystyczna”) and related text nodes.

| Token name | Hex | Notes |
| --- | --- | --- |
| Lime | `#c4f913` | “Kolor główny” (per Figma structure) |
| Purple | `#4101f6` | “Kolor uzupełniający” (per Figma structure) |
| Off white | `#f6f6f6` | Supporting |
| Off black | `#050117` | Supporting (note: the Figma spec text shows inconsistent RGB vs hex; **hex is treated as canonical here**) |

Print guidance mentioned in Figma: prefer Pantone matches when printing (see Figma text in `348:10232`).

## System palette (charts / tables / indicators)

Source: Figma frame `348:11225` (“Kolory systemowe”) HEX text nodes.

Rule (from Figma copy in `348:11231` / `423:8224`): **system colors are only for functional data UI** (charts, tables, indicators), not general branding surfaces.

| Role (as named in guidelines) | Hex |
| --- | --- |
| Cyan | `#16B5F4` |
| Violet | `#6D19F2` |
| Magenta | `#F72BF2` |
| Yellow | `#EFD516` |
| Orange | `#E88D21` |
| Red | `#ED1D4F` |
| Green | `#00AA30` |

## Typography

### Primary UI / communications font

- **Montserrat** (Google Fonts): `https://fonts.google.com/specimen/Montserrat`

Observed styles/sizes in the Brand Guidelines page (non-exhaustive, but useful for UI defaults):

- Montserrat **SemiBold** at `52`, `44`, `28`, `22` (large headings / section titles)
- Montserrat **Bold** at `160`, `130`, `120`, `200`, `24`, `16` (hero/display + labels)
- Montserrat **Regular** at `16`, `18` (body)
- Montserrat **SemiBold** at `14`, `16` (small labels / navigation)

### Logotype note (wordmark)

Figma copy states the logotype uses **Josefin Sans**:

- `https://fonts.google.com/specimen/Josefin+Sans`

Practical implementation note: the Brand Guidelines page itself uses Montserrat heavily for headings, but the written system text still calls out Josefin Sans for the logotype.

### Other font observed in the file

Inter appears in the document (likely for small technical samples). Treat as **supporting**, not a primary brand requirement, unless a later Figma page says otherwise.

## Iconography

Source: Figma text `423:8292` and URL text `424:8486`.

- Library: **Google Material Symbols (Rounded)**
- Link: `https://fonts.google.com/icons?icon.style=Rounded`
- Parameters: **Weight 300**, **Grade 0**, **Optical size 24**
- Base icon colors called out in text: **Off black**, **Purple**, **white**
- Accent icon treatments called out in text: **Lime**, **Purple**, **black**, **white** backgrounds (geometry not specified here beyond “geometrycznym tle”)

## Shadows

Source: Figma text `424:8512`.

System drop shadow parameters:

- X: `0`
- Y: `4`
- Blur: `24`
- Spread: `0`
- Color: `#040116`
- Opacity: `6%`

CSS-style equivalent (for engineering reference):

`box-shadow: 0px 4px 24px 0px rgba(4, 1, 22, 0.06);`

## Motif / pattern rules

### Sigil as background motif

Source: Figma text `405:751`.

- Sigil may be used as a background motif at **70% opacity**.

### Pattern

Source: Figma text `405:769`.

- Pattern is a repeated sigil composition; can be used as decorative background or subtle detail.

## Logo rules (verbatim-ish)

These are copied from Figma text nodes to avoid accidental paraphrase drift.

### Prohibited modifications

Source: `348:775`

```text
Wszelkie modyfikacje logo SOLVER ENERGY są zabronione.

Niedopuszczalne jest zniekształcanie, obracanie, zmiana kolorystyki oraz stosowanie tła ograniczającego czytelność znaku. Zachowanie oryginalnych proporcji i układu elementów jest niezbędne dla utrzymania spójnej i profesjonalnej identyfikacji marki.
```

### Monochrome usage

Source: `348:829`

```text
Wersje monochromatyczne logo SOLVER ENERGY są przeznaczone do stosowania na nośnikach uniemożliwiających użycie pełnej kolorystyki, takich jak druk jednobarwny, grawer czy tłoczenie. Wariant czarny dedykowany jest jasnym podłożom, natomiast biały — tłu ciemnemu, co gwarantuje maksymalny kontrast i czytelność.

Obie formy zapewniają pełną rozpoznawalność znaku oraz zachowują integralność wizualną marki w każdych warunkach technicznych.
```

### Color versions / contrast intent

Source: `348:10023`

```text
Warianty kolorystyczne logo SOLVER ENERGY zapewniają optymalny kontrast i czytelność na różnych podłożach. System przewiduje stosowanie wersji pełnokolorowych oraz achromatycznych, dostosowanych do jasności i intensywności tła. Taki dobór gwarantuje spójną ekspozycję marki oraz wysoką rozpoznawalność sygnetu niezależnie od rodzaju i koloru nośnika.
```

### Clear space (“pole ochronne”)

Source: `348:931`

```text
Pole ochronne wyznacza minimalną wolną przestrzeń wokół logo podstawowego SOLVER ENERGY, gwarantującą jego czytelność. Żaden element graficzny ani tekst nie może naruszać tego obszaru. Wielkość pola wynosi 1,5x modułu „x”, opartego na szerokości litery S з logotypu.
```

### Composition statement

Source: `348:1061`

```text
Logo SOLVER ENERGY składa się z sygnetu i logotypu tworzących spójną, rozpoznawalną całość. Logo występuje w ustalonej kolorystyce i proporcjach.
```

## Typography system statement (verbatim-ish)

Source: `348:10206`

```text
System typograficzny marki SOLVER ENERGY buduje spójny i profesjonalny wizerunek we wszystkich kanałach komunikacji. W logotypie wykorzystano krój Josefin Sans, który nadaje identyfikacji unikalny, nowoczesny charakter.

Podstawowym fontem stosowanym w materiałach informacyjnych i promocyjnych jest Montserrat, wybrany ze względu na swoją wszechstronność oraz doskonałą czytelność zarówno w druku, jak i w formatach cyfrowych.
```
