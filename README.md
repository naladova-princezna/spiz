# Spíž – inventář a spotřeba

Samostatná offline aplikace pro inventář potravin. Dělí se na **Lednici** a **Trvanlivé**,
hlídá datum spotřeby, umí skenovat čárové kódy (kamera i z fotky) i ruční zadání,
má **nákupní seznam** a přenos dat bez jakéhokoli přihlašování. Funguje na PC, iOS i Androidu.
Není propojená s LactoSTOP.

## Funkce
- **Lednice vs. Trvanlivé** – přepínač nahoře; u každé položky se volí, kam patří.
  Řazení včetně „od nejstarších (nejdřív dojíst)“.
- **Hlídání spotřeby** – barevný odpočet + ukazatel čerstvosti, semafor prošlé / brzy / v pořádku.
- **Oznámení** – objeví se při otevření aplikace i tlačítkem „Zkontrolovat teď“.
  Po přidání na plochu (a povolení oznámení) umí připomínat i samo na pozadí
  (na Androidu přes service worker; na iPhonu je potřeba novější systém).
- **Nákupní seznam** – přidávat ručně, tlačítkem košíku u položky, nebo při „došlo“
  (když množství klesne na nulu) rovnou v zadaném počtu. Odškrtávání a „Do spíže“.
- **Přenos dat** – Stáhnout z webu, Sdílet odkazem mezi zařízeními, a Záloha (uložit/načíst soubor).

## Soubory
`index.html`, `sw.js`, `manifest.json`, `html5-qrcode.min.js`, `data.json`,
ikony (`icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`), `README.md`.

## Nasazení na GitHub Pages (jednorázově)
1. Nahraj **všechny** soubory do kořene repozitáře (např. `spiz`).
2. Settings → Pages → Deploy from a branch, větev `main`, složka `/ (root)`.
3. Poběží na `https://<uživatel>.github.io/spiz/`.
4. Na telefonu přidej na plochu: iOS Safari → Sdílet → Přidat na plochu;
   Android Chrome → ⋮ → Přidat na plochu / Nainstalovat.

## Poznámky
- „Stáhnout z webu“ načte poslední verzi publikovanou na stránce (soubor `data.json`).
  Publikovat novou verzi = nahradit tento soubor v repozitáři exportovanou zálohou.
- Sdílený odkaz nese data v sobě; u velmi rozsáhlého inventáře je dlouhý – pak je jistější záloha.
- Po úpravě souborů zvyš verzi cache v `sw.js` (`const CACHE = 'spiz-v4'` …), aby se stáhla nová verze.
