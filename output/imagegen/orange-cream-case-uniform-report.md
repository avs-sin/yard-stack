# Orange Cream uniform case generation report

## Result

- Final asset: `output/imagegen/orange-cream-case-uniform.png`
- Generator: built-in `image_gen`
- Final dimensions: 1254 x 1254 PNG
- Background: real alpha transparency verified; contact shadow retained
- Product arrangement: visually verified as exactly 24 cans in a 6-across x 4-deep grid
- Camera: lower three-quarter product view, approximately 35 degrees above the table, with the carton rotated approximately 25 degrees clockwise
- Identity: supplied Orange Cream can artwork used as the strict reference lock

## Generation history

1. The first built-in render produced an apparent 5 x 5 arrangement and was rejected.
2. The single allowed regenerate corrected the arrangement to exactly 6 x 4.
3. The generated checkerboard was baked into RGB. A built-in background-extraction attempt was rejected because it changed the scene and still did not produce alpha.
4. The accepted 6 x 4 render received a non-generative flood-fill alpha cleanup. The product geometry and can artwork were preserved.

## Final generation prompt

```text
Use case: precise-object-edit
Asset type: square wholesale ecommerce case image
Primary request: Correct only the carton proportions and can grid in the latest generated Orange Cream wholesale case render. Replace the apparent 5-by-5 arrangement with exactly 24 cans arranged as exactly 6 cans across the carton front width by exactly 4 rows deep. Make the carton visibly wider and less deep so the 6x4 grid is unmistakable.
Identity lock: Preserve the official GHOST Energy Orange Cream can artwork, orange-and-cream colors, black-and-white GHOST branding, silver can tops, realistic materials, transparent background, and contact shadow from the latest image.
Composition lock: Keep the lower three-quarter camera about 35 degrees above the table, carton rotated 25 degrees clockwise, left wall/front wall/receding rows visible, centered square crop with even padding, and tall corrugated carton walls.
Lighting lock: camera-left key, brighter front row, falloff toward back rows, thin rim on far carton edge.
Hard count constraint: exactly 24 total cans, exactly 6 across x 4 deep, no fifth depth row, no 25th can, no extra can outside. Front-row labels face camera.
Avoid: any 5x5 grid, 25 cans, fewer than 24, obscured extra cans, shallow display tray, top-down view, high front-on view, altered branding, mixed flavors, text badges, people, props, watermarks, opaque background.
```

## Verification

- `file`: PNG image data, 1254 x 1254, RGBA
- `sips -g hasAlpha`: `yes`
- Corner pixel: transparent (`srgba(0,0,0,0)`)
- Visual review: carton fully in frame; 6 front positions and 4 depth rows; no extra can outside; uniform Orange Cream flavor only

## Repository status

- No code edits made for this task
- No official can asset overwritten
- No commit, push, deployment, or production change performed
