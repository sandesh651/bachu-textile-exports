# Bachu Textile Exports

An animated textile showroom and client demonstration website.

**Client demo:** https://sandesh651.github.io/bachu-textile-exports/

## What is included

- A hero featuring all five supplied fabric families.
- Eighteen model styling looks, with four representative colours for each multi-colour family one ivory-and-gold look, and a daylight printed-scarf look.
- Six additional-use concepts: an embroidered evening pouch, floral scarf, zigzag cushion, eyelet café curtain check table linen and white-and-indigo zigzag bedding.
- Original source swatches, fabric-family filters, an interactive WebGL drape studio, scroll reveals, image movement and pointer-responsive depth effects.
- Motion pause and reduced-motion support.
- A local shortlist and downloadable enquiry brief. The demo does not send enquiries to the business.

## Run locally

Requires Node.js 22 or newer. No dependency installation is needed.

```sh
git clone https://github.com/sandesh651/bachu-textile-exports.git
cd bachu-textile-exports
npm start
```

Open http://127.0.0.1:4173 while the server is running. For client sharing, use the hosted demo link above.

## Validate

```sh
npm run check
npm run check:live
```

The checks verify family coverage, all model and other-use assets, JavaScript syntax and the hosted files against their local SHA-256 hashes.

## Deployment

The website source is in `docs/`. GitHub Pages publishes that folder from `main`; no build or third-party dependencies are required. Images and scripts use relative paths so the project works at the repository subpath.

## Image and content notes

Generated model outfits and other-use visuals are labelled AI styling concepts. They illustrate possibilities and are not claims of existing ready-made stock or certified material performance. Actual shades, motif scale, fabric suitability, lining, construction, care, availability, composition, MOQ and export terms should be confirmed with the business. The small check swatch photograph supports approximate detail only. Business contact routing still needs confirmation before a customer launch.

Fonts load from Google Fonts, with system-font fallbacks. All product and concept images are included in the repository.

The catalogue includes a sixth product card for the royal-blue floral colourway. The red-check thumbnail is an AI studio reconstruction of a small source photo; the original is retained for comparison. Ivory-and-sage section backgrounds complement the textiles.
