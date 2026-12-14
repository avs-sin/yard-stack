# Tropical Mango wholesale case v2 — more depth

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite existing files.

The previous case shot (`output/imagegen/tropical-mango-case.png`) is too flat: high front-on camera, inch-tall tray, even light. This pass must feel like a real 3D object a buyer can walk around.

## Source of truth

- Official Ghost Energy Tropical Mango can is attached (`-i`) and at `tmp/imagegen/tropical-mango.png`.
- Lock that artwork exactly: orange body, cyan top/bottom bands, vertical white GHOST script, ghost mark, palm-tree sun badge, TROPICAL MANGO lettering, ZERO SUGAR / ENERGY marks.
- Do not invent a new can design, flavor, or size. Do not relabel the can.

## Job

Use built-in `image_gen`. Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Photorealistic 24-count Ghost Energy Tropical Mango case with strong three-dimensional depth.
Input images: Image 1: official drinkghost.com Tropical Mango can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray studio sweep. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: A real corrugated shipping carton / beverage case of exactly 24 matching Tropical Mango cans in a 6x4 grid. Taller brown carton walls — not a shallow display tray. Cans sit down inside the box so the walls have volume. Front-row labels face the camera so GHOST and TROPICAL MANGO stay readable.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Lower three-quarter camera, about 30–40 degrees above table, case rotated 20–30 degrees so the left carton wall, front wall, and receding rows are all visible. Square-friendly crop with breathing room. The box is the hero, not a flat grid of lids.
Lighting/mood: Key light from camera-left. Brighter front row, noticeable falloff on back rows. Thin rim light on the far cans and carton edge. Tight contact shadow under the carton. Soft ambient occlusion between cans. No neon. No harsh midday blast.
Constraints: Exactly 24 cans. Preserve official can branding. Only Tropical Mango. No watermark. No added "24 PACK" graphic badges. Not 6-pack rings. Not shrink-wrap. Not a single-can hero on black. Not a flat top-down lid grid.
Avoid: fashion, lifestyle, black void, other flavors, even wraparound light, high front-on camera, inch-tall trays.
```

## Output

1. Generate with built-in `image_gen`.
2. Inspect. If it is still flat, high-front, or not a countable 24, do one targeted regenerate, then stop.
3. Copy the selected file to `output/imagegen/tropical-mango-case-v2.png`. Do not overwrite `output/imagegen/tropical-mango-case.png`.
4. Write a 5-line report to `output/imagegen/tropical-mango-case-v2-report.md`: final path, whether you regenerated, count check, depth check, branding drift.

Do not write into `public/` or `src/`.
