# Roobert Webfont Setup

**Roobert** is a commercial typeface by [Displaay Type Foundry](https://displaay.net/typeface/roobert) and is not distributed via Google Fonts.

To activate Roobert on the ISPMC website, place your licensed `.woff2` webfont files into this directory (`/public/fonts/`) using the exact filenames below:

- `Roobert-Regular.woff2` (weight `400`)
- `Roobert-Medium.woff2` (weight `500`)
- `Roobert-SemiBold.woff2` (weight `600`)
- `Roobert-Bold.woff2` (weight `700`)

The `@font-face` rules are already wired in `src/styles/index.css`. Until the `.woff2` files are added, the site falls back seamlessly to **Plus Jakarta Sans**.

