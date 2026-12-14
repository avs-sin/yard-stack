# Tropical Mango wholesale case photo

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite existing files.

## Source of truth

- Official Ghost Energy Tropical Mango can is attached to this prompt (`-i`) and also saved at `tmp/imagegen/tropical-mango.png`.
- Preserve that can artwork exactly: orange body, cyan top/bottom bands, vertical white GHOST script, ghost mark, palm-tree sun badge, TROPICAL MANGO lettering, ZERO SUGAR / ENERGY marks.
- Do not invent a new can design, flavor, or size. Do not relabel the can.

## Job

Use your built-in `image_gen` tool (edit/transform the attached official can; treat it as the identity-lock reference).

Create a photorealistic **wholesale 24-count case** product photo so a restaurant buyer immediately sees they are ordering a **case of 24 cans**, not a single unit.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo for /store product cards and PDP
Primary request: Transform the attached official Ghost Energy Tropical Mango can into a 24-count wholesale case shot.
Input images: Image 1: official drinkghost.com Tropical Mango can — lock artwork, colors, and lettering exactly.
Scene/backdrop: Seamless light gray / off-white studio sweep. Clean B2B catalog. No lifestyle, people, kitchen, fridge, or retail endcap.
Subject: Open brown corrugated 24-count beverage tray/case packed with the exact same Tropical Mango cans in a 4x6 grid, cans upright. Front-row labels face the camera so GHOST and TROPICAL MANGO stay readable. Optional one matching can standing just outside the tray; the full case is the hero.
Style/medium: Photorealistic studio product photography, commercial catalog, sharp, high detail.
Composition/framing: Three-quarter view, slightly above eye level, product centered, square-friendly crop. Show corrugated case walls and the mass of 24 cans.
Lighting/mood: Soft even studio lighting, subtle aluminum rim highlights, no neon, no harsh shadows.
Constraints: Preserve official can branding exactly. Only Tropical Mango. No watermark. No added graphic overlays such as "24 PACK" badges. Not 6-pack rings. Not a shrink-wrapped fridge pack. Not a single-can hero on black.
Avoid: fashion, lifestyle models, black consumer-PDP void, other Ghost flavors, condensation hero shots, invented logos.
```

## Output

1. Generate the image with built-in `image_gen`.
2. If it lands under `$CODEX_HOME/generated_images/`, copy the selected file to:
   `output/imagegen/tropical-mango-case.png`
3. Inspect the result. If the cans do not match the official artwork or it does not read as a 24-count case, do one targeted regenerate, then stop.
4. Write a 5-line report to `output/imagegen/tropical-mango-case-report.md`: final path, whether you regenerated, and any branding drift you still see.

Do not write into `public/` or `src/`.
