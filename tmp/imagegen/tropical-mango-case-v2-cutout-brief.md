# Tropical Mango case v2 — transparent cutout

You are editing ONE image. Do not edit application code. Do not commit. Do not overwrite existing files.

## Source

- Edit target is attached (`-i`) and also at `output/imagegen/tropical-mango-case-v2.png`.
- This is the approved deeper Tropical Mango 24-count case shot.

## Job

Use built-in `image_gen` in **background-extraction** mode. Ask for a **genuinely transparent** alpha background.

```text
Use case: background-extraction
Asset type: B2B wholesale catalog cutout for /store product cards
Primary request: Remove only the studio sweep. Keep the full carton, all cans, and a soft natural contact shadow under the box so the case still sits on the page.
Input images: Image 1: edit target — Tropical Mango case v2.
Constraints: Change only the background. Keep the case, cans, branding, lighting, and contact shadow unchanged. True transparent alpha, not white, not checkerboard painted in. No watermark. No added text. Do not crop away carton walls. Do not flatten the lighting.
Avoid: replacing the background with a color fill; deleting the ground shadow; cutting into can rims or cardboard edges; changing can artwork.
```

## Output

1. Generate the transparent cutout with built-in `image_gen`.
2. Inspect that the alpha is real and the contact shadow remains.
3. If the shadow is gone or the cut is ragged, do one targeted regenerate, then stop.
4. Copy the selected file to `output/imagegen/tropical-mango-case-v2-cutout.png`.
5. Do not overwrite `tropical-mango-case-v2.png`, `tropical-mango-case.png`, or any official can file.
6. Write a 4-line report to `output/imagegen/tropical-mango-case-v2-cutout-report.md`: final path, whether you regenerated, alpha check, shadow check.

Do not write into `public/` or `src/`.
