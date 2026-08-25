# Automateam — firemní web

Jednostránkový prezentační web firmy Automateam (čisté HTML/CSS/JS, bez build kroku) + dvě právní podstránky. Dvě jazykové mutace (CZ výchozí, EN) přepínané v headeru.

## Struktura

- `public/` — kompletní web, který se nasazuje na hosting
  - `index.html` — hlavní stránka
  - `zasady-ochrany-osobnich-udaju.html`, `zasady-cookies.html` — právní podstránky (pouze CZ)
  - `css/style.css`, `js/main.js`, `assets/`
- `design_handoff_automateam_web/` — designový handoff (referenční prototypy, ne produkční kód)
- `.github/workflows/deploy.yml` — automatický FTP deploy

## Deploy

Každý push do větve `main` nahraje obsah `public/` na hosting přes FTP (GitHub Actions, [SamKirkland/FTP-Deploy-Action](https://github.com/SamKirkland/FTP-Deploy-Action)). Deploy jde spustit i ručně přes „Run workflow".

V nastavení GitHub repozitáře (Settings → Secrets and variables → Actions) je potřeba nastavit:

| Secret | Význam |
|---|---|
| `FTP_HOST` | adresa FTP serveru (bez `ftp://`) |
| `FTP_USERNAME` | přihlašovací jméno |
| `FTP_PASSWORD` | heslo |
| `FTP_REMOTE_DIR` | cílový adresář na serveru — **musí končit lomítkem** (např. `www/`) |

## Google Analytics

GA se načítá pouze po souhlasu s cookies (`accepted`). Measurement ID se doplňuje do konstanty `GA_ID` v `public/js/main.js` — dokud je prázdné, GA se nenačítá vůbec.
