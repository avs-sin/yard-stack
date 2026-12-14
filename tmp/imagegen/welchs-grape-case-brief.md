# Welch's Grape wholesale case photo

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite existing files. Do not touch any other SKU.

## Source of truth — view first

1. Use built-in `view_image` on the attached official can (`-i`) before generating. The same file is at `tmp/imagegen/welchs-grape.png`.
2. Lock that artwork exactly. Do not invent a new can design, flavor, or size. Do not relabel the can.

Identity lock (official Ghost Energy Welch's Grape 16 fl. oz. can):

- Deep vibrant purple body with subtle tone-on-tone graffiti texture (marks like LEGENDARY, BE SEEN, FOCUS, ghost head)
- Silver metallic top and bottom rims
- Top: ENERGY in bold white italic, ZERO SUGAR* under it, wavy white separator
- Vertical white GHOST script with thick black outline; small white ghost mark with one black eye above the G
- Bottom: official Welch's white script with dark blue outline; GRAPE in blocky purple with white border; purple grape cluster with one bright green leaf
- Lower marks: 0 SUGAR PER CAN badge, NATURAL & ARTIFICIAL FLAVOR, ENERGY DRINK, 16 FL. OZ. (473 mL)
- Wavy white decorative lines framing the purple label

Do **not** overwrite `tmp/imagegen/welchs-grape.png` or `public/images/ecommerce-products/welchs-grape.webp`.

## Job

Use your built-in `image_gen` tool (edit/transform the attached official can; treat it as the identity-lock reference).

Create a photorealistic **wholesale 24-count case** product photo so a restaurant buyer immediately sees they are ordering a **case of 24 cans**, not a single unit. This pass must feel like a real 3D object a buyer can walk around — not a flat high-front tray.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy Welch's Grape case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com Welch's Grape can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray / off-white studio sweep. Clean B2B catalog. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real taller brown corrugated shipping carton packed with exactly 24 matching Welch's Grape cans in a 6x4 grid, cans upright. Taller carton walls — not a shallow inch-tall display tray. Cans sit down inside the box so the walls have volume. Front-row labels face the camera so GHOST, Welch's, and GRAPE stay readable. Only this flavor.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, about 30–40 degrees above the table, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat grid of lids.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Thin rim light on the far cans and carton edge. Tight contact shadow under the carton. Soft ambient occlusion between cans. No neon. No harsh midday blast.
Constraints: Exactly 24 cans. Preserve official can branding. Only Welch's Grape. No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other Ghost flavors (Tropical Mango, Orange Cream, etc.), even wraparound light, high front-on camera, inch-tall trays.
```

## Output

1. View the attached official can first.
2. Generate the image with built-in `image_gen`.
3. Inspect the result. If the first result is flat, high-front, an inch-tall tray, or not a countable 24 cans in a 6x4 grid, do **one** targeted regenerate, then stop.
4. Copy the selected file to:
   `output/imagegen/welchs-grape-case-v2.png`
   If it lands under `$CODEX_HOME/generated_images/`, copy from there. Do not overwrite the official can files.
5. Do **not** write a report file. Do not write into `public/` or `src/`. Do not touch other flavor images.

Do not commit.
