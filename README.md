# Mustang Armament — clean-slate concept

A design concept and build recommendation for [mustangarmament.com](https://www.mustangarmament.com/).

- **`index.html`** — clean-slate homepage concept. Uses Mustang Armament's real products, real prices
  and real photography, pulled live from their own CDN at full resolution.
- **`why.html`** — the UX audit of the current site, what changed in the concept and why, and a
  recommended technology stack for a firearms retailer.

## Why this exists

The current site runs on **AmmoReady**, a hosted FFL e-commerce platform. AmmoReady's own
customization documentation exposes no custom CSS, no theme editing and no template access — so most
of what's wrong with the current site is not something anyone can fix inside it. That is the finding
the concept is built to demonstrate.

The single largest defect: product photographs exist on the CDN at **5303×1801** and are served to
visitors at **230×150**.

## Running it

Static HTML and CSS, no build step and no dependencies.

```bash
python3 -m http.server 8899
# then open http://localhost:8899/index.html
```

Two external dependencies at runtime, both by design: Google Fonts (Barlow Condensed, Inter) and
Mustang Armament's existing Filestack CDN for imagery.

## Honest limits

- Product data, prices and photography were read from the live site on **2 August 2026** and are a
  snapshot — they are not synced.
- Every claim about the current site was verified against the live page or its source. Every claim
  about a third-party platform, processor or distributor in `why.html` is marked with how strongly
  it's sourced (`verified` / `secondary` / `unconfirmed`).
- Fields that require information I did not have — street address, phone, hours, FFL number,
  financing rate — are marked in amber in the concept rather than invented.
- The stack research hit its fetch ceiling. Notably unconfirmed: what the AmmoReady API actually
  exposes, and BigCommerce's firearms position against its own primary terms. Both are flagged in
  `why.html` as things to confirm before committing money.

## Not affiliated

Not affiliated with or endorsed by Mustang Armament & Consulting. Their products, prices, photography,
logo and copy are used here solely to illustrate a design concept for their own consideration.
