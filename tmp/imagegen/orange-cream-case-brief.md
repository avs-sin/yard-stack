# Orange Cream wholesale case v2

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite existing files. Do not touch any other SKU (no Tropical Mango, OG Colada, Welch’s Grape, Strawberry Watermelon, Original Grape OG).

## Source of truth — view first

1. Use built-in `view_image` on the attached official can (`-i` / `tmp/imagegen/orange-cream.png`) BEFORE generating.
2. Lock that artwork exactly. Do not invent a new can, flavor, or size. Do not relabel.

Official Ghost Energy **Orange Cream** identity (must match the PNG):

- Bright orange top and bottom bands; large off-white / cream middle with jagged torn-paper edges.
- Cream field has a faint tan graffiti pattern (words such as GHOST, ENERGY, FOCUS, LEGEND, BE SEEN).
- Vertical **GHOST** in heavy black brush-script with a thick white outline; ghost character icon facing left, sitting above the T.
- Orange top band: **ENERGY** in bold black italic with white outline, then **ZERO SUGAR***.
- Bottom: circular orange-and-cream popsicle / creamsicle badge with a bite from the top corner; **ORANGE CREAM** in bold black caps with white outline; **NATURAL & ARTIFICIAL FLAVOR** under the flavor name.
- Small marks: **0 SUGAR PER CAN**, **ENERGY DRINK 16 FL. OZ. (473 mL)**.
- Matte printed label, silver/chrome rim and foot.

This is NOT Tropical Mango (no cyan/teal bands, no palm-tree sun badge, no orange body with teal shoulders).

Do NOT overwrite `tmp/imagegen/orange-cream.png` or `public/images/ecommerce-products/orange-cream.webp`.

## Job

Use built-in `image_gen`. Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy Orange Cream wholesale case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com Orange Cream can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray / off-white studio sweep. Clean B2B catalog. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real taller brown corrugated shipping carton / beverage shipper packed with exactly 24 matching Orange Cream cans. Grid is 6 across the front row by 4 rows deep (6x4 = 24). Every silver lid must be countable. Cans sit down inside the box so the carton walls have volume — not a shallow inch-tall display tray. Front wall may be lower so front-row labels read; side and back walls stay tall. Front-row labels face the camera so GHOST and ORANGE CREAM stay readable.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat lid grid.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Depth from light falloff + tall carton walls + a tight contact shadow under the carton. Soft ambient occlusion between cans. Thin rim light on the far cans and carton edge. No neon. No harsh midday blast.
Constraints: Exactly 24 cans in a 6x4 grid. Count the lids. Not 5x5. Not 25. Not 20. Preserve official Orange Cream branding exactly. Only Orange Cream. No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other Ghost flavors (especially Tropical Mango cyan/teal), even wraparound light, high front-on camera, inch-tall trays, 5x5 grids, invented logos.
```

## Output

1. `view_image` the attached official can first.
2. Generate with built-in `image_gen`.
3. Inspect the result yourself:
   - Count check: exactly 24 lids in a 6-across × 4-deep grid. Fail if 5x5 / 25 / any other count.
   - Depth check: lower three-quarter, 20–30° rotation, tall shipper walls, back-row falloff, contact shadow. Fail if flat, high-front, or inch-tall tray.
   - Branding check: orange + cream torn-paper Orange Cream cans with GHOST script, ghost mark, creamsicle badge, ORANGE CREAM lettering. Fail if cyan/teal Tropical Mango or other flavor drift.
4. If ANY of those fail, do ONE targeted regenerate, then stop. Do not loop.
5. Copy the selected file to:
   `output/imagegen/orange-cream-case-v2.png`
   If the file already exists, overwrite only that case file.
6. Do not write into `public/` or `src/`. Do not write a report file. Do not create extra flavors or extra PNGs.

Existing worktree files for other SKUs must stay untouched.
