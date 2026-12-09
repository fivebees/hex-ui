# Changelog

## 0.2.0

- Punkty wejścia: `.`, `./tokens`, `./themes/fivebees`, `./themes/honey`, `./themes/solver`, `./primitives`, `./portal`, `./report`, `./portal/styles`.
- Trzy warstwy tokenów: prymitywne `--raw-*`, semantyczne `--bg`, `--fg`, `--accent`, `--raised`, `--sub`, `--ctl`, `--div`, `--danger`, `--radius-base`, `--font-sans`, oraz opcjonalne `--tile-border`.
- Stare nazwy z main (`--background`, `--primary`, `--accent` i reszta palety) zostają jako aliasy. `Button`, `MetricCard` i `ScenarioTable` dalej je czytają. `themePalettes` dla `honey` i `solver` ma te same wartości co dotychczas.
- Motyw `fivebees`: jasny `#fdfcf9` / `#232526` / `#db1a7a`, ciemny `#232526` / `#fdfcf9` / `#d8e710`, Funnel Display, `--radius-base: 0`.
- Motyw `honey` i `solver`: tylko kolory już zapisane w `src/tokens/palettes.ts`.
- Portal: katalog z gałęzi `cursor/portal-klienta`. Logo i nazwa studia idą przez propsy. Na tej gałęzi nie było osobnych modułów `PortalShell`, `Sidebar`, `TileCard`, `StatusBadge`, `KpiRow`, `GanttTimeline`, więc 0.2.0 ich nie dokłada.
- `Button`: wariant `tagline` i `TagTrend` `"neutral"`, przepisane z `vendor/hex-ui` w solverze (kolory trendu stałe, kreska dla `neutral`). Reszta różnic vendora (easing, secondary, dysk strzałki, zmienne ikon) zostaje poza tym wydaniem.
- Paczka buduje się przez `vp pack` (`pack` w `vite.config.ts`). Publikacja do GitHub Packages jest w workflow na tagu `v*` i nie jest częścią tego wydania, dopóki nie ma osobnego OK.
