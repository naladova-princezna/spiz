# Spíž – inventář a spotřeba

Aplikace pro inventář potravin s novým designem. Dělí se na **Lednici**, **Mražák**
a **Trvanlivé**, hlídá spotřebu, skenuje čárové kódy, má nákupní seznam a **Přehled**
spotřeby vs. plýtvání. Funguje na PC, iOS i Androidu.

## Obrazovky
- **Úvodní obrazovka** – při prvním spuštění přihlášení / vytvoření účtu / pokračovat bez účtu, pak výběr domácnosti.
- **Databáze potravin** – ve formuláři „Vybrat z databáze“ předvyplní název, kategorii, místo, jednotku a odhadne datum spotřeby; rychlé čipy (+3 dny, +týden, +měsíc…).
- **Domů** – souhrn (prošlé / brzy), „Brzy spotřebovat“ a nákupní seznam.
- **Spíž** – hledání, filtr míst (Vše / Lednice / Mražák / Trvanlivé), seznam položek
  s barevným štítkem spotřeby a místem. Klepnutím na položku se otevře detail.
- **Spotřeba** – co je prošlé a co brzy skončí.
- **Přehled** – kolik se spotřebovalo včas (%), spotřebováno vs. vyhozeno, aktivita
  za 4 týdny a nejvíc vyhazovaná kategorie.
- **+ (FAB)** – přidání položky (sken kódu i ruční zadání).
- **Ozubené kolo** – Nastavení: účet a domácnost, oznámení, skenování, data a záloha.

Detail položky umí **Snědeno** / **Vyhodit** (zapíše se do Přehledu), přidat na seznam,
upravit a smazat.

## Dva režimy
- **Jen toto zařízení** – data v prohlížeči; přenos odkazem nebo zálohou.
- **Sdílená domácnost** – přihlášení e-mailem, připojení ke společné domácnosti kódem;
  více lidí přidává i ubírá nezávisle a změny se díky realtime synchronizaci objeví u všech.

## Backend (Supabase)
Nasazený projekt `spiz`. Frontend se připojuje publikovatelným klíčem (ve frontendu bezpečný).
Data chrání politiky na úrovni řádků (RLS) – každý vidí jen domácnosti, jejichž je členem.
Tabulky: `households`, `household_members`, `items`, `shopping_items`, `food_events`.
Spotřebování i přehledy se logují do `food_events`.

### Zabezpečení přihlášení
E-mail + heslo, s **potvrzením e-mailu** (po registraci přijde ověřovací odkaz).
Pokud bys chtěla přihlášení okamžité bez ověřování, vypni v Supabase:
**Authentication → Providers → Email → Confirm email = off**.

## Soubory
`index.html`, `sw.js`, `manifest.json`, `html5-qrcode.min.js`, `supabase.min.js`,
`data.json`, ikony, `README.md`.

## Nasazení na GitHub Pages
1. Nahraj **všechny** soubory do kořene repozitáře (např. `spiz`).
2. Settings → Pages → Deploy from a branch, větev `main`, složka `/ (root)`.
3. Poběží na `https://<uživatel>.github.io/spiz/`. Na telefonu přidej na plochu.

> Po úpravě souborů zvyš verzi cache v `sw.js` (`const CACHE = 'spiz-v9'` …).
