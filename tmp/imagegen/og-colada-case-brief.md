# OG Colada wholesale case — 24-count shipper + cutout

You are generating catalog images for **Ghost Energy OG Colada only**. Do not edit application code. Do not commit. Do not overwrite existing files. Do not touch any other SKU.

Do **not** overwrite the official can identity-lock files:
- `tmp/imagegen/og-colada.png`
- `public/images/ecommerce-products/og-colada.webp`

This pass must feel like a real 3D object a buyer can walk around — not a flat lid grid. Recipe: exactly 24 slim cans in a 6-across by 4-deep grid, taller corrugated shipper, lower three-quarter camera, 20–30° rotation, camera-left key with back-row falloff, official OG Colada artwork locked. Then a transparent cutout that keeps a contact shadow.

**One regenerate max** across this whole job. Spend it only if the first case shot is flat, high-front, an inch-tall tray, not a countable 24, or the artwork drifts. Then stop.

## Source of truth — view first

1. Use built-in `view_image` on the attached official can (`-i`) before generating. The same file is at `tmp/imagegen/og-colada.png`.
2. Lock that artwork exactly. Do not invent a new can design, flavor, or size. Do not relabel the can.

Identity lock (official Ghost Energy OG Original Colada slim 8.4 fl oz / 250 mL can):

- Slim, taller-narrower 8.4 fl oz aluminum can (not a 16 oz Ghost can)
- Matte white body with a subtle tone-on-tone wallpaper of faint ghost marks / ENERGY / FOCUS
- Pale yellow / cream bands wrapping the top and bottom
- Silver metallic top rim and base
- Vertical white GHOST script with a thick black outline; small white ghost mascot with two black eyes above the G
- Top yellow band: ENERGY in bold italic white with black outline; ZERO SUGAR* in small black caps under it
- Bottom yellow band: black circular OG seal, simple black-and-white smiley, palm fronds on the left, hibiscus on the right
- Flavor lettering: ORIGINAL in clean black; COLADA in yellow-outlined black; NATURAL & ARTIFICIAL FLAVOR under it
- Lower marks: 0 SUGAR PER CAN badge, ENERGY DRINK, 8.4 FL OZ (250mL)

Do not turn the can orange, cyan, purple, or pink. Do not mix Tropical Mango, Orange Cream, grape, or any other Ghost flavor. Do not invent a 16 oz size.

## Job 1 — studio case photo

Use built-in `image_gen`. Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy OG Colada case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com OG Original Colada can — lock artwork, colors, size, and lettering exactly.
Scene/backdrop: Seamless light gray studio sweep. Clean B2B catalog. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real taller brown corrugated shipping carton / beverage shipper packed with exactly 24 matching OG Colada slim cans in a 6-across by 4-deep grid (24 lids, not 25). Taller carton walls — not a shallow display tray. Cans sit down inside the box so the walls have volume. Front-row labels face the camera so GHOST, OG, ORIGINAL, and COLADA stay readable. Only this flavor.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, about 30–40 degrees above the table, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat grid of lids.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Thin rim light on the far cans and carton edge. Tight contact shadow under the carton. Soft ambient occlusion between cans. No neon. No harsh midday blast.
Constraints: Exactly 24 slim 8.4 fl oz OG Colada cans. Count the lids. Reject 5x5 (25), 4x4 (16), and any extra can outside the carton. Preserve official can branding. Only OG Colada. No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other Ghost flavors, even wraparound light, high front-on camera, inch-tall trays, 16 oz cans.
```

## Job 2 — transparent cutout

After the selected studio case is saved, use built-in `image_gen` in **background-extraction** mode on that approved case shot. Ask for a **genuinely transparent** alpha background.

```text
Use case: background-extraction
Asset type: B2B wholesale catalog cutout for /store product cards
Primary request: Remove only the studio sweep. Keep the full carton, all 24 cans, and a soft natural contact shadow under the box so the case still sits on the page.
Input images: Image 1: edit target — the selected OG Colada case v2 studio shot.
Constraints: Change only the background. Keep the case, cans, branding, lighting, and contact shadow unchanged. True transparent alpha, not white, not checkerboard painted in. No watermark. No added text. Do not crop away carton walls. Do not flatten the lighting. Do not regenerate the product.
Avoid: replacing the background with a color fill; deleting the ground shadow; cutting into can rims or cardboard edges; changing can artwork.
```

## Output

1. View the attached official can first.
2. Generate the studio case with built-in `image_gen`.
3. Inspect. If it is flat, high-front, an inch-tall tray, not a countable 24 in a 6x4, or the artwork drifted, do **one** targeted regenerate, then stop. Do not regenerate again.
4. Copy the selected studio file to `output/imagegen/og-colada-case-v2.png`. If it lands under `$CODEX_HOME/generated_images/`, copy from there.
5. Run the transparent cutout on that selected studio file. Keep the contact shadow. Copy the cutout to `output/imagegen/og-colada-case-cutout.png`.
6. Do **not** write a report file. Do not write into `public/` or `src/`. Do not overwrite the official can files. Do not touch other flavor images.

Do not commit.
