# Handoff: Automateam — one-page firemní web

## Overview
Jednostránkový prezentační web firmy Automateam (automatizace pro firmy) + dvě právní podstránky (Zásady ochrany osobních údajů, Zásady cookies). Bez kontaktního formuláře — CTA vede kotvou na sekci s kontakty týmu. Web má dvě jazykové mutace (CZ výchozí, EN) přepínané v headeru; podstránky jsou zatím pouze česky.

## About the Design Files
Soubory v tomto balíčku jsou **designové reference vytvořené v HTML** — prototypy ukazující zamýšlený vzhled a chování, ne produkční kód k přímému nasazení. Úkolem je **znovu vytvořit tyto návrhy v cílovém prostředí** (React, Next.js, Astro, plain HTML/CSS… podle toho, co projekt používá) s jeho zavedenými vzory. Pokud žádné prostředí neexistuje, zvol vhodný framework (pro statický one-page web stačí plain HTML/CSS/JS nebo Astro).v

## Fidelity
**High-fidelity.** Barvy, typografie, spacing, texty i interakce jsou finální — implementuj pixel-perfect. Texty přebírej PŘESNĚ (obě jazykové verze jsou v logice prototypu ve slovníku `tr` na konci `Automateam.dc.html`).

## Design Tokens
Barvy:
- Primární fialová (tlačítka, odkazy): `#7c2bd9`, hover `#651fb4`
- Tmavá fialová (nadpisy sekcí): `#521691`
- Zelená (tečka za nadpisem): `#00c300`
- Text: `#241f2e`; sekundární text: `#4a4456`; muted: `#6f6880`
- Pozadí stránky: `#ffffff`
- Hero gradient: `linear-gradient(115deg, #1c0930 0%, #3d0d5e 38%, #6d1585 62%, #2a0a45 100%)`
- Hero tagline: `#e4d5f7` (celý text stejnou barvou, normální řez)
- Footer gradient: `linear-gradient(120deg, #170a33 0%, #2a1152 60%, #3b1266 100%)`
- Footer text: `#e9ddfa`, muted `#b7a3d9`, adresa `#9d87c4`
- Neaktivní jazyk v přepínači: `#9a93a8`, aktivní `#7c2bd9`

Typografie: **Archivo** (Google Fonts) pro vše. Nadpisy weight 800, letter-spacing -0.02em.
- H1 hero-claim: `clamp(36px, 5vw, 60px)`, line-height 1.08
- H2 sekce: `clamp(32px, 3.6vw, 46px)`
- Jména týmu (h3): 30px
- Body: 16–17px / line-height 27–28px

Radius: tlačítka **10px**, cookie banner 14px, cookie tlačítka 8px. Stín CTA: `0 6px 24px rgba(124,43,217,0.35)`.

## Screens / Views

### 1. Hlavní stránka (`Automateam.dc.html`)

**Header (fixed, zobrazuje se až při scrollu)** — `position:fixed`, nahoře stránky je SKRYTÝ (`translateY(-110%)`); jakmile `scrollY > 10`, vysune se s přechodem `transform 0.3s ease`. Bílý, `rgba(255,255,255,0.92)` + `backdrop-filter: blur(10px)`, stín `0 1px 12px rgba(40,10,71,0.08)`. Obsah max-width 1200px, padding 14px 24px. Vlevo logo (výška 30px). Vpravo: přepínač **EN | CZ** (aktivní jazyk fialově, oddělovač `|` v `#c9c2d6`, volba se ukládá do `localStorage` klíč `at_lang`) a tlačítko „Kontakt"/„Contact" (fialové, padding 10px 26px, radius 10px, kotva na `#kontakt`). Plynulý scroll: `html{scroll-behavior:smooth; scroll-padding-top:90px}`.

**Hero** — tmavý fialový gradient, rovné hrany. Obsah centrovaný, padding 130px 24px:
- Logo Automateam uprostřed, výška `clamp(52px, 7vw, 84px)`, levitace: `@keyframes float {0%,100%{translateY(0)} 50%{translateY(-12px)}}`, 5s ease-in-out infinite; filter `brightness(1.5) saturate(1.1) drop-shadow(0 0 26px rgba(160,80,255,0.55))`
- Pod logem tagline: CZ „Využijte naplno potenciál Automatizace." / EN „Unlock the full potential of Automation." — `clamp(17px, 2vw, 21px)`, `#e4d5f7`, celé normálním řezem
- Za textem radiální glow: elipsa 640×420px, `radial-gradient(ellipse, rgba(140,60,220,0.4), transparent 70%)`, blur 14px
- **Canvas animace** (celá plocha hero, pointer-events none): mřížka 72px (linky `rgba(255,255,255,0.05)`, 2×2px tečky v uzlech `rgba(255,255,255,0.07)`) + světelné pulzy klouzající po linkách. Pulz = tečka r 2.2px se stopou (linear gradient do průhledna, délka 60–160px), shadowBlur 7. Počet ≈ šířka/160, min 6. Barvy: `rgba(180,120,255,α)`, `rgba(110,160,255,α)`, `rgba(230,110,215,α)`. Rychlost 0.5–1.4 px/frame; po opuštění plochy respawn. Respektuj `prefers-reduced-motion`.

**Sekce claim** — bílé pozadí, centrovaná, padding 104px 24px 24px:
- H1 `#521691` + zelená tečka: CZ „Vytvoříme automatizaci / pro Vaše podnikání." / EN „Automation / that works for your business."
- Podtitul (`#4a4456`, 19px): CZ „Navrhujeme a stavíme systémy přesně pro váš byznys." / EN „We design and build systems tailored to your business."
- CTA fialové tlačítko (padding 14px 38px, radius 10px, kotva `#kontakt`): CZ „Úvodní konzultace zdarma" / EN „Free initial consultation"

**Sekce Šetříme čas / We save your time** — max-width 1200px, grid `repeat(auto-fit, minmax(300px, 1fr))`, gap 48px/110px, align center. Vlevo `assets/automateam-tools.png` (max-width 440px), vpravo H2 `#521691` a 3 odstavce (17px/28px, gap 24px), tučný začátek věty `#521691`:
1. **Workflows.** Nastavíme procesy, které běží bez Vás. Vy řešíte byznys, ne rutinu. / We set up processes that run without you. You focus on business, not routine.
2. **Aplikace na míru. / Custom applications.** Umíme spojit nesourodé aplikace nebo postavit nový systém přesně podle Vašich potřeb. / We can connect disparate applications or build a new system exactly to your needs.
3. **Mobilní aplikace. / Mobile apps.** iOS a Android aplikace pro zákazníky nebo pro Váš interní tým. / iOS and Android apps for your customers or your internal team.

**Sekce kontakt (`id="kontakt"`)** — **max-width 900px**, vycentrovaná, grid 2 sloupce (`repeat(auto-fit, minmax(300px,1fr))`, `justify-items:center`), gap 64px/110px. Každá karta je flex column a kontakty jsou přichycené dole (`margin-top:auto`), takže e-maily obou osob jsou na stejné úrovni:
- Foto: čtverec, width 100%, max-width 342px, `object-fit:cover`
- Jméno h3 30px `#521691`; role 15px `#6f6880`; bio 16px/27px; e-mail fialový tučný odkaz; telefon `#241f2e` bez podtržení
- Ondřej Meier — Business Automation Lead — bio CZ: „Více než 10 let spojuji byznys s techologií. V Automateam navrhuji automatizační strategie a starám se o to, aby Inteligence skutečně pracovala a pomáhala." / EN v `tr.en.bio1` — ondrej@ondrejmeier.cz — +420 739 273 337 (foto `assets/ondrej-meier.png`)
- Jan Kopecký — Senior Developer — bio CZ: „V Automateam mám na starosti především kód. Zaměřuji se na vývoj a nezáleží, zda se jedná o web, mobilní aplikaci nebo CRM na míru." / EN v `tr.en.bio2` — kopecky@automateam.cz — +420 702 186 995 (foto `assets/jan-kopecky.png`)

**Footer** — tmavý gradient, rovná hrana. Grid `1fr auto 1fr`, `align-items:end`, padding 56px 24px 20px:
- Vlevo: logo (výška 28px, filter `brightness(1.5) saturate(1.1)`), zarovnané dolů na úroveň odkazu „Cookies"; klikatelné — smooth scroll nahoru na začátek stránky
- Uprostřed (centrované, pod sebou): „Zásady ochrany osobních údajů / Privacy Policy" a „Cookies" (barva `#e9ddfa`, hover bílá + underline)
- Vpravo (pod sebou, zarovnané doprava, dolů na úroveň Cookies): „Spravovat souhlas / Manage consent" (znovu otevře cookie banner) a „© 2025 Automateam" (13.5px `#b7a3d9`)
- Pod gridem centrovaně: „Automateam s.r.o., Náchodská 24, Poříčí, 541 03 Trutnov, IČO: 23453869" (13px `#9d87c4`)
- Mobil ≤680px: grid do jednoho sloupce, vše zarovnané vlevo, gap 28px

**Cookie banner** — fixed vpravo dole (24px), `width: min(400px, 100vw - 48px)`, bílý, radius 14px, stín `0 12px 50px rgba(23,10,51,0.3)`, padding 24px:
- Křížek ✕ v pravém horním rohu (absolute, 12px od okrajů); pod ním logo (24px) vlevo — žádný nadpis
- Text (13px/20px `#4a4456`) — CZ/EN verze v `tr.*.cookieText`
- Základní stav — 3 tlačítka v řadě (flex, gap 10px, radius 8px): **Přijmout/Accept** (fialová `#7c2bd9`, hover `#651fb4`, bílý text), **Odmítnout/Decline** a **Předvolby/Preferences** (světlé `#f6f4fa`, border `#ddd6e8`)
- Po kliknutí na Předvolby (nebo „Spravovat souhlas" ve footeru se banner otevře také v základním stavu — sekce Funkční se zobrazí až po kliknutí na Předvolby): nad tlačítky řádek „Funkční/Functional — Vždy aktivní/Always active" (zelený text `#00a800`) s rozbalovací šipkou (čtvereček 18×18, border 1.5px) — po rozbalení šedý box s vysvětlením (`tr.*.funcDesc`); třetí tlačítko se změní na **Uložit/Save** (bílé, border)

### 2. Podstránky (`zasady-ochrany-osobnich-udaju.dc.html`, `zasady-cookies.dc.html`)
Jednodušší sticky header (logo → odkaz na úvod, tlačítko Kontakt). Obsah max-width 760px, padding 72px 24px 96px. H1 `clamp(32px,4vw,44px)` `#521691`; H2 24px `#241f2e`; H3 18px `#521691`; body 16px/27px. Na konci „← Zpět na úvod". Texty převzít 1:1. Pouze česky.

## Interactions & Behavior
- Header: skrytý nahoře, vysune se při `scrollY > 10` (transition `transform 0.3s ease`); scroll listener `{passive:true}`
- Jazykový přepínač EN | CZ: přepíná všechny texty hlavní stránky vč. cookie banneru; uložení do `localStorage` `at_lang` (`cz` výchozí)
- „Kontakt" a CTA → smooth scroll na `#kontakt`; logo ve footeru → smooth scroll nahoru
- Cookie consent: `localStorage` klíč `at_cookie_consent` (`accepted` / `declined` / `necessary`). Banner se zobrazí, když klíč neexistuje; Přijmout/Odmítnout/Uložit uloží a zavřou; ✕ jen zavře; „Spravovat souhlas" znovu otevře v základním stavu. Google Analytics (_ga, _gid, _gat) načítat pouze po souhlasu `accepted`.
- Hero canvas: requestAnimationFrame; přepočet na resize

## State Management
- `cookieOpen`, `prefsMode` (zobrazená sekce Funkční), `funkcniOpen` (rozbalený popis), `lang`, `scrolled`
- Stav canvas animace mimo React state; žádný data fetching

## Responsive
- Grid sekcí: `repeat(auto-fit, minmax(300px, 1fr))` — pod ~650px stackují
- Footer: pod 680px jeden sloupec, zarovnání vlevo
- Typografie přes `clamp()`; `scroll-padding-top: 90px`

## Assets
- `assets/automateam-logo.png` — logo (fialové na průhledné; v hero/footeru zesvětlené filtrem)
- `assets/automateam-favicon.png` — favicon
- `assets/automateam-tools.png` — ilustrace nástrojů (sekce Šetříme čas)
- `assets/ondrej-meier.png`, `assets/jan-kopecky.png` — fotky týmu (průhledné pozadí)

## Screenshots
- `screenshots/homepage.png` — hlavní stránka (pozn.: fotky týmu se v zachyceném obrázku nemusely vykreslit — směrodatné jsou soubory v `assets/`)
- `screenshots/zasady-ochrany-osobnich-udaju.png`, `screenshots/zasady-cookies.png` — podstránky

## Files
- `Automateam.dc.html` — hlavní stránka (referenční prototyp; logika vč. slovníku překladů `tr` je ve třídě `Component` na konci souboru)
- `zasady-ochrany-osobnich-udaju.dc.html`, `zasady-cookies.dc.html` — podstránky
- Pozn.: prototypy odkazují na interní runtime (`support.js`, `_ds/…`) — ignoruj ho, směrodatné jsou markup, inline styly a logika (header, jazyky, cookie banner, canvas animace).
