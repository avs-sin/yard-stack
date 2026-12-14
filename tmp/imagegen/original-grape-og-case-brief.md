# Original Grape OG wholesale case — Tropical Mango v2 recipe

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite existing files.

Do **not** overwrite the official can identity-lock files:
- `tmp/imagegen/original-grape-og.png`
- `public/images/ecommerce-products/original-grape-og.webp`

This pass must match the Tropical Mango v2 recipe: taller carton, lower 3/4 camera, 20–30° rotation, side key light, exactly 24 cans, official artwork locked. It must feel like a real 3D object a buyer can walk around — not a flat lid grid.

## Source of truth

- Official Ghost Energy Original Grape OG can is attached (`-i`) and at `tmp/imagegen/original-grape-og.png`.
- Lock that artwork exactly: matte white body with tone-on-tone light-gray graffiti (ghost marks, GHOST, BE SEEN, FOCUS, LEGEND, ENERGY), silver aluminum rims, vertical black GHOST script with white outline and ghost mascot on the G, ENERGY + ZERO SUGAR at the shoulder, circular OG smiley badge, ORIGINAL lettering, NATURAL & ARTIFICIAL FLAVOR, 0 SUGAR PER CAN, ENERGY DRINK / 16 FL. OZ. (473mL).
- Do not invent a new can design, flavor, or size. Do not relabel the can. Do not turn the white Original OG can purple or grape-colored. Do not add the word GRAPE to the can. Do not mix Welch's Grape or any other Ghost flavor.

## Job

Use built-in `image_gen`. Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy Original Grape OG case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com Original Grape OG / Original OG can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray studio sweep. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real corrugated shipping carton / beverage case of exactly 24 matching Original Grape OG cans in a 6-across by 4-deep grid (24 lids, not 25). Taller brown carton walls — not a shallow display tray. Cans sit down inside the box so the walls have volume. Front-row labels face the camera so GHOST, the OG badge, and ORIGINAL stay readable.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, about 30–40 degrees above table, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat grid of lids.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Thin rim light on the far cans and carton edge. Tight contact shadow under the carton. Soft ambient occlusion between cans. No neon. No harsh midday blast.
Constraints: Exactly 24 cans. Count the lids. Reject 5x5 (25), 4x4 (16), and any extra can outside the carton. Preserve official can branding. Only Original Grape OG / Original OG (white graffiti can). No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other flavors, purple/grape recolors, even wraparound light, high front-on camera, inch-tall trays.
```

## Output

1. Generate with built-in `image_gen`.
2. Inspect. If it is still flat, high-front, or not a countable 24, do one targeted regenerate, then stop.
3. Copy the selected file to `output/imagegen/original-grape-og-case-v2.png`.
4. Write a 5-line report to `output/imagegen/original-grape-og-case-report.md`: final path, whether you regenerated, count check, depth check, branding drift.

Do not write into `public/` or `src/`. Do not touch any other SKU image files.
