# Welch's Grape uniform case generation report

## Deliverable

- Image: `output/imagegen/welchs-grape-case-uniform.png`
- Format: PNG, 1254 x 1254
- Generation mode: built-in `image_gen`
- Source identity reference: `tmp/imagegen/welchs-grape.png`
- Code edits: none
- Commit: none

## Final prompt

Use case: product-mockup. Create one square ecommerce wholesale-case product image of an open taller-wall brown corrugated shipper holding exactly 24 identical GHOST Energy Welch's Grape cans in a 6-across by 4-deep arrangement. Preserve the official purple Welch's Grape can artwork from the supplied reference without redesigning, simplifying, inventing, or substituting branding. Center the fully visible carton with even padding in a lower three-quarter view approximately 35 degrees above the table, rotated 25 degrees clockwise so the left wall, front wall, and receding rows are visible. Face front-row labels toward the camera. Use camera-left studio key light, a brighter front row with falloff toward the rear, a thin rim on the far carton edge, and a tight contact shadow. Use genuine transparent alpha. No extra cans, mixed flavors, badges, carton text, watermark, people, props, neon, lifestyle setting, shallow tray, top-down view, or high front-on view.

## Verification

- Visual count: 24 cans in a 6 x 4 arrangement.
- Camera: lower three-quarter view with the left and front carton walls and receding rows visible.
- Carton: taller corrugated shipper; cans sit inside the walls.
- Lighting: camera-left key, front-to-back falloff, far-edge rim, and contact shadow present.
- Branding: Welch's Grape purple can design retained; one flavor only; no added pack badge or carton copy.
- Framing: square, centered, fully in frame with even surrounding space.
- Background: real alpha verified (`TrueColorAlpha`, non-opaque, alpha range 0 to 1). The cutout was also checked on a solid light background to confirm the can art and carton remained intact.
- Contact shadow: retained as a soft translucent shadow beneath the carton.
- Regeneration: not used for count or camera; the first composition passed. One targeted background-extraction pass was used because the initial renderer output baked transparency preview pixels. That pass also returned RGB, so the neutral checkerboard pixels were converted to an alpha mask and the contact shadow was preserved during final PNG post-processing.

## Unverified

- Tiny label text on cans away from the front row is not guaranteed to be character-perfect at this viewing scale.
