# Tropical Mango uniform case (Codex)

Read `/Users/lyonx/Projects/yard-stack/tmp/imagegen/ghost-case-uniform-look.md` and follow it exactly.

You are generating ONE catalog image. Do not edit application code. Do not commit. Do not overwrite official cans.

## Identity lock

- Official can attached (`-i`) and at `tmp/imagegen/tropical-mango.png`.
- Lock artwork: orange body, cyan bands, vertical white GHOST script, ghost mark, palm-tree sun badge, TROPICAL MANGO lettering.

## Job

Use built-in `image_gen` (not Python image_gen.py). Treat the attached can as the identity-lock reference.

```text
Use case: product-mockup
Asset type: B2B wholesale catalog photo
Primary request: Photorealistic 24-count Ghost Energy Tropical Mango case matching the uniform look bible.
Input images: Image 1 official Tropical Mango can — lock artwork exactly.
Scene/backdrop: Seamless light gray studio sweep.
Subject: Brown corrugated 24-count shipper, taller walls, 6x4 grid, no extra can outside.
Composition/framing: Lower three-quarter, 35° above table, case rotated 25° clockwise, square crop, even padding.
Lighting/mood: Key camera-left, front-row brighter, back-row falloff, rim on far edge, tight contact shadow.
Constraints: Exactly 24 cans. Official branding only. No watermark. No 24 PACK badge.
```

## Output

1. Generate with built-in `image_gen`.
2. If count is not 24 or camera is flat/high-front, one regenerate then stop.
3. Copy selected file to `output/imagegen/tropical-mango-case-uniform.png`.
4. Write a 5-line report to `output/imagegen/tropical-mango-case-uniform-report.md`.

Do not write into `public/` or `src/`.
