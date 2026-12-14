# Strawberry Watermelon wholesale case — Tropical Mango v2 recipe

You are generating catalog images for ONE flavor only. Do not edit application code. Do not commit. Do not overwrite existing files.

Do **not** overwrite the official can identity-lock files:
- `tmp/imagegen/strawberry-watermelon.png`
- `public/images/ecommerce-products/strawberry-watermelon.webp`

This pass must match the Tropical Mango v2 recipe: taller corrugated shipper, lower 3/4 camera, 20–30° rotation, camera-left key with back-row falloff, exactly 24 cans, official artwork locked. It must feel like a real 3D object a buyer can walk around — not a flat lid grid.

## Source of truth

- Official Ghost Energy Strawberry Watermelon can is attached (`-i`) and at `tmp/imagegen/strawberry-watermelon.png`.
- Lock that artwork exactly: slim 8.4 fl oz aluminum can; neon-pink body with tone-on-tone ghost / star / FOCUS / ENERGY / LEGEND watermark; lime-green top and bottom bands separated by a jagged white torn-paper edge; silver aluminum rims; white cartoon ghost mascot with black eyes; vertical GHOST script in a white-to-black gradient with a thick black outline; ENERGY + ZERO SUGAR* on the green shoulder; STRAWBERRY WATERMELON in bold white caps above NATURAL & ARTIFICIAL FLAVOR; small strawberry + watermelon-slice illustration; 0 SUGAR PER CAN box; 8.4 FL OZ (248 mL).
- Do not invent a new can design, flavor, or size. Do not relabel the can. Do not turn the pink/lime can orange, cyan, purple, white, or Tropical Mango. Do not mix any other Ghost flavor.

## Job 1 — 24-count case photo

Use built-in `image_gen`. Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy Strawberry Watermelon case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com Strawberry Watermelon can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray studio sweep. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real corrugated shipping carton / beverage case of exactly 24 matching Strawberry Watermelon cans in a 6-across by 4-deep grid (24 lids, not 25). Taller brown carton walls — not a shallow display tray. Front wall may have a wide viewing cutout so front-row labels stay readable. Cans sit down inside the box so the walls have volume. Front-row labels face the camera so GHOST and STRAWBERRY WATERMELON stay readable.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, about 30–40 degrees above table, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat grid of lids.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Thin rim light on the far cans and carton edge. Tight contact shadow under the carton. Soft ambient occlusion between cans. No neon. No harsh midday blast.
Constraints: Exactly 24 cans. Count the lids. Reject 5x5 (25), 4x4 (16), and any extra can outside the carton. Preserve official can branding. Only Strawberry Watermelon (pink body, lime bands). No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other flavors, Tropical Mango orange/cyan, even wraparound light, high front-on camera, inch-tall trays.
```

## Output for Job 1

1. Generate with built-in `image_gen`.
2. Inspect. If it is still flat, high-front, not a countable 24, or the cans do not match the official pink/lime Strawberry Watermelon artwork, do **one** targeted regenerate, then stop. Do not regenerate a second time.
3. Copy the selected file to `output/imagegen/strawberry-watermelon-case-v2.png`.

## Job 2 — transparent cutout

After the case photo is saved, use built-in `image_gen` in **background-extraction** mode on that saved case photo. Ask for a **genuinely transparent** alpha background.

```text
Use case: background-extraction
Asset type: B2B wholesale catalog cutout for /store product cards
Primary request: Remove only the studio sweep. Keep the full carton, all cans, and a soft natural contact shadow under the box so the case still sits on the page.
Input images: Image 1: edit target — the Strawberry Watermelon case v2 you just saved.
Constraints: Change only the background. Keep the case, cans, branding, lighting, and contact shadow unchanged. True transparent alpha, not white, not checkerboard painted in. No watermark. No added text. Do not crop away carton walls. Do not flatten the lighting. Do not change can artwork.
Avoid: replacing the background with a color fill; deleting the ground shadow; cutting into can rims or cardboard edges.
```

## Output for Job 2

1. Generate the transparent cutout with built-in `image_gen`.
2. Inspect that the alpha is real and the contact shadow remains. If the shadow is gone or the cut is ragged, do one targeted regenerate, then stop.
3. Copy the selected file to `output/imagegen/strawberry-watermelon-case-cutout.png`.
4. Do not overwrite `strawberry-watermelon-case-v2.png` or any official can file.

## Stop

Do not write a report. Do not write into `public/` or `src/`. Do not touch any other SKU image files.
When both PNGs are on disk, print the absolute paths and stop.
