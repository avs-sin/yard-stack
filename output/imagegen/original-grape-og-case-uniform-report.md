# Original Grape OG uniform case report

Status: **Not ready for final use**

## Output

- Image: `output/imagegen/original-grape-og-case-uniform.png`
- Dimensions: 1254 x 1254 pixels
- Format: PNG, 8-bit RGB
- SHA-256: `c1961b18116f112a63fb7f96efd6a390f1179e063ff91010ea1779c48649ed96`

## Visual verification

- Exactly 24 cans are visible in a countable 6-across x 4-deep grid.
- The case is a taller-wall brown corrugated shipper.
- The carton is fully framed in a square composition.
- The image uses a lower three-quarter product view with receding rows visible.
- The front-row Original Grape OG labels face the camera.
- The camera is slightly more frontal than the 25-degree clockwise target.
- No extra can, mixed flavor, person, lifestyle prop, watermark, or `24 PACK` badge is present.

## Blocking verification failure

The built-in image generator rendered the transparency checkerboard into the image. File metadata confirms `hasAlpha: no`. A dedicated background-extraction pass also returned an RGB PNG with no alpha channel. The required genuine transparent background is therefore not verified or delivered.

## Generation history

1. Initial built-in image-generation edit used the supplied official can as the identity lock. It produced a 5 x 5 arrangement and was rejected.
2. The one permitted count/camera regeneration corrected the layout to exactly 6 x 4 cans. This is the saved composition.
3. A background-extraction-only pass requested genuine alpha while locking the composition. It still returned an RGB image and was rejected.

## Final generation prompt

```text
Use case: precise-object-edit
Asset type: square ecommerce wholesale case product image
Primary request: Correct only the can grid and carton proportions in Image 1. The current image incorrectly shows 25 cans in a 5-by-5 grid. Replace that arrangement with exactly 24 cans in exactly FOUR horizontal rows from front to back, with exactly SIX cans in each row from left to right: Row 1 = 6, Row 2 = 6, Row 3 = 6, Row 4 = 6. Total = 24. Make the carton wider and less deep as needed so all six cans across and all four rows are visibly countable.
Input images: Image 1 is the composition to correct. Image 2 is the strict identity-lock reference for the official Original Grape OG can artwork.
Composition/framing: preserve the square centered ecommerce composition, lower three-quarter camera about 35 degrees above the table, carton rotated 25 degrees clockwise, carton fully in frame with even padding. Show the front and left carton walls and all four receding rows. Do not use a 5x5 layout.
Subject: a taller-wall brown corrugated shipper with exactly 24 cans, organized as a rectangular 6-across x 4-deep grid. Front-row labels face camera. No cans outside.
Lighting: preserve camera-left key, brighter front row, gentle falloff on back rows, far-edge rim, and tight contact shadow.
Transparency: keep a genuine transparent alpha background with only the soft contact shadow retained.
Can identity: use Image 2 exactly for every can. Preserve the white/ice-blue art, black GHOST logo, ghost icon, ENERGY ZERO SUGAR header, OG smile badge, and ORIGINAL wording. Do not redesign or recolor.
Constraints: This is the one count-correction pass. Exactly 24 total. Exactly 6 columns and exactly 4 rows. One flavor only. Preserve official can proportions and artwork. No badge, watermark, person, prop, or opaque background.
Avoid: 25 cans, 5 columns, 5 rows, any partial fifth row, hidden extra cans, missing cans, mixed flavors, purple cans, malformed branding, top-down view, front-on view, shallow tray.
```

## Repository state

- Repository: `/Users/lyonx/Projects/yard-stack`
- Branch: `main`
- Existing unrelated worktree changes were preserved.
- No code edits were made.
- No commit, push, deployment, publication, or production modification was performed.
