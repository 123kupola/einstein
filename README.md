<!-- SPDX-License-Identifier: BSD-3-Clause -->

# `ein·stein` (*Samo ena*) — Open-Source Non-Repeating Floor, Classroom & Geodesic Dome Portal

**Live Target:** [`https://einstein.smilepowered.org`](https://einstein.smilepowered.org) · **Built with:** Astro `6.4.8` + Starlight `0.40.0` (Node `24`, Vercel Edge Static)

> **Etymology (`ein·stein`):** Named after the German geometric term ***ein Stein*** — literally **"one stone / one tile"** (*samo en kamen / samo ena ploščica*) — for the 2023 13-sided aperiodic "Hat" monotile discovered by Smith, Myers, Kaplan, and Goodman-Strauss. Not affiliated with or named after the physicist, nor endorsed by any third-party toy brand.

[![Watch the ein·stein 6-Chapter Master Showcase](src/assets/einstein_master_showcase_poster.png)](public/videos/einstein_master_showcase.mp4)

* **"One Video to Rule Them All" (`01:12`, `7.26 MB` `MP4`):** [`public/videos/einstein_master_showcase.mp4`](public/videos/einstein_master_showcase.mp4) — plays natively with instant `<video>` streaming on **`einstein.smilepowered.org`** (and is sized `< 10 MB` so it can also be dragged directly into GitHub's web Markdown editor for inline GitHub `README` playback!).
* **Full-Length Chapter Walkthroughs (YouTube Embeds):** Multi-minute step-by-step tutorials (such as the `02:15` `8.00 mm` Classroom Sun walkthrough [`https://youtu.be/MSTWPAa8XBE`](https://youtu.be/MSTWPAa8XBE)) stream via `src/components/YouTubeEmbed.astro` (`youtube-nocookie.com`) so git clone size stays fast and lean.

---

## What This Site Publishes End-to-End

1. **Why *Ein Stein* (`Samo ena`) & `TRL` Honesty (`/overview/why-one-tile/`):** Verified mathematics (`TRL-3`) vs. open physical winter/load hypotheses (`TRL 1–2`) and 5 humanitarian & *Precious Plastic* applications.
2. **Free `1:1` Printable A4 & Laser/CNC Templates (`/diy/printable-templates/`):** Direct 1-click downloads in `public/templates/` (`19.2 cm` single-sheet classroom A4, `31.5 cm` half-scale bench pack, `63.0 cm` full-scale `Tile A + Mirror B`, and `1:1` `mm` SVG).
3. **2-Hole Wooden Ruler & `30°/45°` Miter-Saw Mold Workshop (`/diy/wooden-ruler-mold/`):** Zero-string-stretch layout using a scrap wooden ruler with holes at `10.5 cm` & `31.5 cm`, plus the complete **7-part `25 × 15 mm` wall-strip cut list** using only `30°` and `45°` miter-saw stops.
4. **Lift-Off `105 mm` Pin-Hole Jig, Liquid WPC & Clockwise Laying (`/diy/pin-jig-and-laying/`):** Pour-in-place wood-sand composite waffles without single-use plastic grids, plus strict clockwise 2-stack hand-cart laying.
5. **Schools, Kindergartens & Multi-Material 3D Printing (`/school-3d/brick-multimaterial-kit/`):** `1U = 8.00 mm` modular brick compatibility via flat-table **Top-Stud Bridge Clutching**, `1×` reusable `1×1` brick spacers, and `TPU 95A` V-groove living hinges.
6. **`123kupola` Geodesic Domes (`/domes/123kupola-architecture/`):** `809`-tile `12 m` `3V` dome floor layout, `21 cm` **Hex-Wing** perimeter weather flashing, pallet math, and modular glass+wood skylight coupon R&D.
7. **Open Falsification Lab & 3D/4D Explorations (`/lab/falsification-experiments/`):** `EXP-01..03` destructive test protocols + cross-laminated 3D stacked monotile sphere, `51.84°` stepped pyramid, and 4D tesseract core.
8. **Support Us & Founding Front-Seat Roadmap (`/support/front-seat-roadmap/`):** DIY is free forever; transparent EU manufacturing calculus explains why early supporters get digital `L/R` `.stl` kits today plus a **Founding Front-Seat Ticket** toward company formation and physical **Multi-Color Sun Motif** & `63 cm` mold production.

---

## Local Development & Verification Gates

```bash
npm install
npm run dev          # Local preview at http://localhost:4321
npm run build        # Production static build -> dist/
npm run verify:head  # parse5 HTML head/body assertion (0 leaked stylesheets in <body>)
```

## Vercel Deployment (`123kupola/einstein` $\rightarrow$ `einstein.smilepowered.org`)

1. Import **`123kupola/einstein`** in Vercel (Framework Preset: **Astro**, Root Directory: `./`, Build Command: `npm run build`, Output Directory: `dist`).
2. Attach custom domain **`einstein.smilepowered.org`** (`CNAME` `einstein` $\rightarrow$ `cname.vercel-dns.com`).

## License

Released under the **[BSD 3-Clause License](LICENSE)**.
