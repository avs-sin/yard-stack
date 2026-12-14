# Strawberry Watermelon case uniform report

## Deliverable

- Image: `output/imagegen/strawberry-watermelon-case-uniform.png`
- Format: PNG, 1254 × 1254, RGBA
- Generation mode: built-in `image_gen`
- Source identity reference: `tmp/imagegen/strawberry-watermelon.png`
- Official source file overwritten: no

## Result

The final image shows one taller brown corrugated shipper with exactly 24 Strawberry Watermelon cans in a manually countable 6-across × 4-deep grid. It uses a lower three-quarter product view, approximately 35° above the table, with the case rotated approximately 25° clockwise. The case is centered with even square padding. Lighting comes from camera-left, with a brighter front row, rear falloff, a far-edge rim, and a tight contact shadow.

The first generation produced an incorrect 5 × 5 grid and was discarded. The single allowed count/camera regeneration corrected the layout to 6 × 4. The built-in transparency pass still returned an RGB checkerboard, so the connected exterior checkerboard was converted to real alpha without regenerating the product. The retained contact shadow remains visible.

## Verification

- Manual can count: 6 columns × 4 rows = 24
- Extra can outside carton: none
- Flavor mix: none; Strawberry Watermelon only
- Front labels facing camera: yes, six front-row labels
- Camera/carton match: lower three-quarter view; taller shipper; left, front, and receding rows visible
- Background: real alpha confirmed (`hasAlpha: yes`, `opaque=False`)
- Dimensions: 1254 × 1254
- File type: 8-bit RGBA PNG
- Watermark or `24 PACK` badge: none observed

## Prompt set

### Initial generation

```text
Use case: product-mockup
Asset type: ecommerce wholesale case product image
Primary request: Create one photorealistic studio product image of an open brown corrugated wholesale shipper holding exactly 24 identical GHOST Energy Strawberry Watermelon cans, using Image 1 as the strict official can-artwork identity reference.
Input images: Image 1 is the sole identity reference for every can. Preserve its official green and hot-pink Strawberry Watermelon artwork, GHOST logo, fruit artwork, proportions, and color relationships. Do not redesign, simplify, recolor, or invent packaging.
Scene/backdrop: Genuine transparent background with clean alpha. Keep a tight, realistic contact shadow under the carton only.
Subject: One taller-walled brown corrugated 24-count shipper, arranged exactly 6 cans across by 4 rows deep. All 24 cans sit down inside the carton. No can outside the carton. Front-row labels face the camera. One flavor only.
Style/medium: High-end photorealistic ecommerce product photography; realistic aluminum cans, corrugated cardboard grain, clean commercial retouching.
Composition/framing: Square, product centered, carton fully in frame with even padding on every side. Lower three-quarter view, camera 35 degrees above the table. Rotate the entire case 25 degrees clockwise so the left carton wall, front wall, and four receding rows are visible. This must look like a taller shipping carton, not a shallow display tray. Clearly readable 6-by-4 grid and exactly 24 cans.
Lighting/mood: Studio key from camera-left. Brighter front row with controlled falloff toward the back rows, thin rim light on the far carton edge, realistic reflections, tight contact shadow.
Color palette: Natural kraft brown carton; preserve the exact recognizable green, pink, black, and white Strawberry Watermelon can palette.
Constraints: Exactly 24 cans in a 6 across x 4 deep arrangement; correct locked camera angle and rotation; preserve official can identity from Image 1 only; clean transparent alpha; keep contact shadow; no added packaging graphics on carton.
Avoid: Extra or missing cans, extra can outside, mixed flavors, invented can artwork, misspelled or substituted branding, 24 PACK badge, watermark, people, props, neon, lifestyle setting, opaque white or gray background, top-down view, high front-on view, shallow tray, cropped carton.
```

### Allowed count correction

```text
Use case: precise-object-edit
Asset type: ecommerce wholesale case product image
Primary request: Correct only the can grid/count in Image 2. Keep Image 2's studio product-photo composition, brown taller-walled shipper, camera angle, 25-degree clockwise carton rotation, lighting, transparent background, contact shadow, and overall crop. Rebuild the interior grid as exactly 24 cans arranged in exactly 6 columns across the front width by exactly 4 rows deep. Image 1 remains the sole strict identity reference for the official GHOST Energy Strawberry Watermelon can artwork.
Input images: Image 1 is the official can-artwork identity lock. Image 2 is the composition/edit target whose incorrect 5-by-5 grid must be corrected to a clearly countable 6-by-4 grid.
Subject: One brown corrugated taller 24-count shipping carton. Exactly six cans are visible across each row, and exactly four rows recede into depth: 6 + 6 + 6 + 6 = 24 total. No fifth row. No seventh column. No hidden or extra can. All cans remain inside the carton. Front six labels face the camera.
Composition/framing: Square, centered, fully in frame with even padding. Lower three-quarter view, camera 35 degrees above table, case rotated 25 degrees clockwise. Left wall, front wall, and all four receding rows visible. The 6-by-4 grid must be visually unambiguous and manually countable.
Lighting: Camera-left studio key, brighter front row, falloff on back rows, thin rim on far edge, tight contact shadow.
Transparency: Genuine transparent alpha outside the product and contact shadow.
Constraints: Change only the grid from the incorrect 5-by-5 layout to exactly 6 across by 4 deep. Preserve the official green/hot-pink Strawberry Watermelon artwork from Image 1, carton style, camera, lighting, crop, and clean alpha. One flavor only.
Avoid: 25 cans, 5-by-5 grid, five rows, extra or missing cans, mixed flavor, altered or invented artwork, can outside carton, 24 PACK badge, watermark, opaque checkerboard, white or gray background, top-down, high front-on, shallow tray.
```

### Background extraction

```text
Use case: background-extraction
Asset type: final ecommerce wholesale case cutout
Primary request: Remove only the light checkerboard background from Image 1 and replace it with genuine transparent alpha. Preserve the complete approved product image pixel-for-pixel as closely as possible.
Input images: Image 1 is the locked final 24-can Strawberry Watermelon case image and the sole edit target.
Constraints: Change only the background to true transparency. Preserve exactly 24 cans in the clear 6 across x 4 deep grid; preserve every can, official Strawberry Watermelon artwork, carton shape and corrugated texture, camera angle, 25-degree rotation, composition, crop, lighting, edges, scale, and colors. Preserve the soft tight contact shadow under and immediately beside the carton, with semi-transparent shadow pixels. Clean product edges with no white fringe or checkerboard remnants.
Avoid: Any regeneration or redesign of the cans, carton, labels, grid, count, camera, crop, lighting, dimensions, or contact shadow; no opaque white, gray, or checkerboard background; no halo; no extra or missing cans; no text changes.
```

## Repository status

- Code edits: none
- Commit: none
- Push: none
- Deployment: none
- Production changes: none

