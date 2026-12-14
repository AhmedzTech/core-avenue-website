# Core Avenue website

Bilingual (English / Arabic) website for Core Avenue: legal translation, notary & attestation, PRO & visas, and company formation in the UAE.

## What's here

| Path | Purpose |
|---|---|
| `index.html` | The homepage. Static HTML, CSS and JS, no build step. |
| `data/pulse.json` | Data for the **UAE Business Pulse** board on the homepage. A scheduled sync job will update this file daily from official UAE open-data sources. Until then it holds sample values, marked `"sample": true`. |
| `assets/img/` | Logo mark for light and dark backgrounds. |

## Status: draft

Placeholders to replace before launch:
- Estimator prices and timelines (the `EST` object in `index.html`)
- WhatsApp number (`WA_NUMBER` in `index.html`), phone, email, address, working hours, trade licence number
- Years in business, documents processed, client testimonials
- Contact form handler (it shows a "preview only" note for now)
- Arabic copy needs a native-speaker proofread

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (add `?lang=ar` for Arabic).

## Hosting

GitHub Pages from the `main` branch root. Add a `CNAME` file once the domain is chosen.
