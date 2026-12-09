---
name: portal-klienta
description: Składanie widoków portalu klienta Hive z tokenów i klas w tym repo. Używaj przy kafelku, liście klientów, dokumencie, osi czasu albo nowym ekranie katalogu /portal.
---

# Portal klienta w Hex UI

Chrome portalu jest tutaj. Treść tenanta i sesja zostają w Hive. Payload `/admin` to CMS, nie ten ekran.

## Pliki

- `src/tokens/portal.ts` - pary jasny / ciemny i `portalCssVars`
- `src/portal/portal.css` - klasy, korzeń `.portal`
- `src/portal/PortalCatalog.tsx` - lista, start (kafle), harmonogram
- `src/portal/fixtures.ts` - wzorzec układu, nie rekordy klientów
- `src/portal/schedule.ts` - pozycja paska na osi
- trasa `src/app/portal/page.tsx`

Pełna umowa dla agentów Hive jest w `fivebees/hive-project`, skill `portal-klienta`. Tu są reguły, bez których widok rozjedzie się z resztą portalu.

## Reguły

- Kolory tylko ze zmiennych `--bg`, `--fg`, `--accent`, `--raised`, `--sub`, `--ctl`, `--div`, `--danger`.
- Jasny: róż `#db1a7a` na offwhite `#fdfcf9`. Ciemny: limonka `#d8e710` na offblack `#232526`. Akcentu nie neguj.
- Mały tekst w różu zostaw na `--bg` (na `--raised` jest 4.15:1). Liczba od 22 px może być na `--raised`.
- `border-radius: 0` na kaflu, polu, przycisku, menu. Wyjątek: pigułka motywu `.sw`.
- h1 i tytuł kafla: `--accent`, 700, tracking .04em. Etykiety małymi literami.
- Rola `klient` nie widzi listy klientów. Przełącznik roli w katalogu nie idzie do produkcji.
- `fixtures.ts` nie dostaje kwot, telefonów ani HTML makiet landingów. Pusty rekord to `.empty`.
- Oś czasu: `.bar-g` praca studia, `.bar-g.cl` udział klienta, `.bar-g.on` rytm stały, `.ms` jeden dzień. Ostatni dzień maksymalnie na 97% szerokości.
- Nowy ekran (kreator, radar, raport, audyt, bank, uwagi) bierz z klas już obecnych w `portal.css`. Nie dodawaj drugiej palety.

Katalog lokalnie: `npm run dev:showcase`, potem `http://localhost:3001/portal?view=klienci&role=admin&mode=light`. Widoki: `klienci`, `start`, `harmonogram`. Role: `admin`, `klient`. Motyw: `light`, `dark`.
