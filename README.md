# Core Avenue website

Bilingual (English / Arabic) website for Core Avenue: legal translation, notary & attestation, PRO & visas, and company formation in the UAE.

## What's here

| Path | Purpose |
|---|---|
| `index.html` | The homepage. Static HTML, CSS and JS, no build step. |
| `data/pulse.json` | Data for the **UAE Business Pulse** board on the homepage. A scheduled sync job will update this file daily from official UAE open-data sources. Until then it holds sample values, marked `"sample": true`. |
| `assets/img/` | Logo mark for light and dark backgrounds. |

## Contact form

`contact.html` sends requests through Web3Forms. The access key in the page is public by design; the inbox address is not in the code.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (add `?lang=ar` for Arabic).

## Hosting

GitHub Pages from the `main` branch root. Custom domain: `coreavenue.ae` (see `CNAME`).
