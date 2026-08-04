# Mustang Armament — website concepts (unofficial)

An unaffiliated set of website concepts for [mustangarmament.com](https://www.mustangarmament.com/),
built by a customer. **Not affiliated with, endorsed by, or connected to Mustang Armament &
Consulting LLC.** Nothing here is for sale, no data is collected, and every control is inert.

**Live:** <https://ltraverse.github.io/mustang-armament-concept/>

If anyone at Mustang Armament would like this taken offline, it comes down immediately.

## What's here — three layouts × three styles

Nine views, rendered from one shared content model.

| Layout | The argument it makes |
|---|---|
| **`gallery.html`** | The photography *is* the product |
| **`heritage.html`** | Twenty-seven years is the reason to trust it |
| **`spec.html`** | Purpose-built, and here are the numbers |

Each layout renders in three visual styles, switchable live from the bar at the top of every page:

| Style | What it is |
|---|---|
| **Neutral** | Dark premium. Belongs to neither owner, so it stays the default |
| **Creator** | Pure black, violet→cyan gradient, extended italic caps — the register of the channels the new partners work in |
| **Mustang** | A **light** theme preserving the existing marks: horse head, flag, black/red/white, condensed caps |

The chosen style persists across layouts, so you can hold a style and walk the layouts, or hold a
layout and walk the styles.

Three layouts exist because there are three genuinely defensible answers to *why buy from Mustang* —
and choosing one on their behalf would be handing over a preference dressed as advice.

## Files

- `index.html` — front door: what this is, and the nine views
- `about.html` — non-affiliation, what's real and what isn't, takedown statement
- `data.js` — the shared content model: catalog, thesis, specifications, finishes
- `theme.css` — all three themes plus shared structure, switched by `[data-theme]`
- `chrome.js` — the mockup banner, layout/style switchers, shared renderers
- `robots.txt` — disallows everything

## What's real and what isn't

**Real** — the twelve rifles, with their actual names, prices, chamberings, barrel lengths and
finishes, read from the live site on **2 August 2026**. The photography, hotlinked from Mustang's own
Filestack CDN at the resolution the files actually hold. The engineering specifications and
quotations, taken from the founder's own on-camera walkthrough.

**Not real** — every cart, account, checkout and button. All inert.

**The defect this exists to demonstrate:** the product photographs sit on the CDN at **5303×1801**
and the live site requests them at **230×150**.

## Running it locally

Static HTML, CSS and JS. No build step, no dependencies, no package manager.

```bash
python3 -m http.server 8899
# then open http://localhost:8899/
```

Two runtime dependencies, both deliberate: Google Fonts (Inter, Archivo, Oswald) and Mustang
Armament's existing Filestack CDN for imagery.

## Honest limits

- Catalog data and photography are a **snapshot** taken 2 August 2026. Nothing is synced.
- Every claim about the current site was verified against the live page or its source.
- Fields requiring information not publicly available — street address, phone, hours, FFL number,
  financing rate — are left as placeholders rather than invented.
- Verified on desktop and on a phone. Not tested in Safari, or in any browser older than current.

## Not affiliated

Not affiliated with or endorsed by Mustang Armament & Consulting LLC. Their products, prices,
photography, logo and copy are used here solely to illustrate a design concept for their own
consideration, and are removed on request.
