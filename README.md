<!-- SPDX-License-Identifier: BSD-3-Clause -->

# ein·stein — one tile, a floor that never repeats

**Live:** [einstein.smilepowered.org](https://einstein.smilepowered.org) · Astro 6 static site

_ein Stein_ is German for "one stone" (_samo ena ploščica_): the 13-sided aperiodic monotile found in 2023 by Smith, Myers, Kaplan and Goodman-Strauss.

The site is a one-page DIY guide to making the mold yourself:

- **A · String & nail:** circle, hexagon, star, then 13 corners. No tools at all.
- **B · Protractor walk:** 13 edges, 3 lengths, 3 angles. The table and drawing are generated in `src/components/ProtractorWalk.astro`.
- **C · Wooden mold box:** 2-hole ruler plus a 13-strip cut list using only 30° and 45° saw cuts.
- **D · Toy bricks:** an 8 mm brick mold with clip-on corners (video on YouTube).
- **Free 1:1 templates** are in `public/templates/`.

Donations: [revolut.me/clawdie](https://revolut.me/clawdie). Nothing is sold or shipped yet.

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # -> dist/
npm run verify:head  # no stylesheets leaked into <body>
```

## Deploy (Vercel)

Import `123kupola/einstein` with the **Astro** preset (build `npm run build`, output `dist`). Then add the domain `einstein.smilepowered.org` with the DNS record `CNAME einstein → cname.vercel-dns.com`.

## License

[BSD 3-Clause](LICENSE)
