# Garage menu

`assets/garage.jpg` is a Three.js still rendered with the player car from `src/car.js` and the crew models from `src/crew.js`. The garage, lighting and camera are in `tools/garage-scene.js`. Road cars use `src/street.js` and have separate JPEGs named after their vehicle IDs. Run `node tools/garage.mjs` for all vehicles or `node tools/garage.mjs odyssey` for one vehicle in a Chrome development environment to regenerate the image, then `npm run build` to update the offline game.

## Previous opening screen — assets/grid.png
Built-in imagegen prompt

Generate a photoreal, spectacular wide 16:9 2048x1152 cinematic motorsport action photograph, an edge-to-edge racing game menu BACKGROUND ONLY, no interface, no titles, no overlay typography. A single modern McLaren Formula One racing car, rich vivid luminous papaya orange and bare black carbon fiber McLaren racing livery, crisp number 81 on the nose, authentic racing sponsor decals, black slicks with thin yellow sidewall rings, halo and small anonymous helmet with black visor (no visible face), charging toward camera at speed on the Road America race circuit at Elkhart Lake Wisconsin. Dramatic low front three-quarter tracking shot taken from just above the asphalt, nose pointing diagonally toward lower LEFT, rear toward right. Crucial asymmetrical composition: the entire car is on the RIGHT side of the photograph, centered at x=71%, y=54%, big, occupies about 55% of image width, clearly visible from front wing at x=42% to rear wing at x=97%. Leave the left 40% empty dark negative space of shadowy forest and track. Haut couture of motorsport photography, ultra crisp detailed car, panning background and strongly motion streaked dark textured asphalt foreground, dynamic sense of speed, red and yellow striped kerbs sweeping toward bottom right, blurred catch fence and dense wooded Wisconsin tree line, soft atmospheric hills. Warm late afternoon sun coming through trees high behind the car on the right, gorgeous golden rays and glowing bright rim light, hints of warm bright sky through treetops, deep cool dark charcoal teal shadows on left and bottom, realistic, high contrast, editorial quality, exhilarating. No other vehicles, no added lettering or watermark, no frames.

## 2013 Passat SE

The player model and the garage render share the mesh and PBR materials in
`src/passat/`. The standalone game constructs the car locally. The opponent
omits the detailed instruments, and the player's rear camera runs at up to
15 Hz. The paint uses a filtered track cubemap captured on first use.
The door mirrors use that environment, while the centre mirror is live.

Run `node tools/passat.mjs` to export and reload-check `assets/passat.glb`.
The GLB includes the HURYDW plate and static instruments. In-game scripts
drive the gauges, rear camera, wheel pivots and brake lights. After changing
the model, run `node tools/garage.mjs passat` and `npm run build`.

## Formula cars

The #81 McLaren and #3 Red Bull share a chassis model in `src/car.js`.
The team textures in `src/formula/paint.js` are original drawings informed
by the [MCL40 launch](https://www.mclaren.com/racing/formula-1/2026/mclaren-racing-reveal-livery-for-the-mclaren-mastercard-formula-1-teams-2026-challenger/)
and the [RB22 launch](https://www.formula1.com/en/latest/article/first-look-red-bull-unveil-striking-new-livery-for-2026-f1-season.61MNwo6zMoxUtOAjS8JH0S).
The cockpit uses separate crops of one rear camera, updated at up to 15 Hz.
The centre post is hidden from the driver to keep the sightline clear.

Run `node tools/export-cars.mjs formula redbull` to generate and reload-check
both GLB models. Run `node tools/garage.mjs formula redbull` and then
`npm run build` to update the garage stills and offline game.

## Atlas, Element, Odyssey, Crown Victoria, Camry and Tempo

The player cars and gallery stills use the detailed models in `src/road/`.
Body stations and pillar locations are in `body.js`, fascias and lighting
in `ends.js`, and wheel assemblies and badges in `trim.js`. The interiors
share the Passat's driver camera and live centre mirror. The side mirrors
use environmental reflections. The road opponents use the lighter meshes
in `src/street.js` to limit the rendering cost of an eight-car field.

Run `node tools/export-cars.mjs atlas element odyssey crown camry tempo` to validate
the gauges and export the six standalone GLBs. The exports show the
instruments at rest. Run `node tools/garage.mjs atlas element odyssey crown camry tempo`
and `npm run build` to refresh the gallery and offline game. With the local
server running, `node tests/garage.mjs` captures chase, portrait, landscape
and 55 mph driver views.

The Camry uses a gray cloth interior and paired analog gauges. The two-door
Tempo has longer doors, fixed rear quarter windows and a central speedometer.
The Crown Victoria uses a standard white Wisconsin plate with GETOCRZR.

## 2018 Atlas exterior

The white Atlas now uses a dedicated exterior in `src/atlas/body.js`. The player keeps the working dashboard, steering and mirror. The lower-detail Atlas skips the interior and uses the same white finish as the player. The fascia artwork is a generated photographic approximation. It is embedded as a JPEG data URI in `src/atlas/fascia-image.js`. The shared UV layout also drives normal, roughness and rear brake emissive maps generated by `src/atlas/materials.js`.

Regenerate with `node tools/atlas-preview.mjs`, `node tools/export-cars.mjs atlas`, `node tools/garage.mjs atlas` and `npm run build`. The four review views in `preview/` are rendered directly from the game mesh under studio lighting.

### Built-in image generation prompt for the fascia sheet

Create one square photographic UV texture sheet for a 3D automotive model. Two stacked equally sized extremely sharp real studio photographic closeups, upper half is a straight-on dead center level FRONT view of a white US market 2018 Volkswagen Atlas SEL VR6 SUV, lower half is a straight-on dead center REAR of the same vehicle. First generation PRE FACELIFT 2018 design with the big round VW badge, two chrome horizontal bars integrating into rectangular twin LED headlamps, classic black lower grille and rectangular fog lights, rear red geometric lamps with chrome bar across tailgate and round VW badge. Original 2018, NO new illuminated light strip. Blank white license plate recess on rear, no front plate. Crop each shot tightly from just above the lights to just below the bumper, so we see the complete bumper and lamps side to side, only a sliver of hood or rear glass at top and NO wheels, no ground, no cabin. Both full widths fit with tiny margins on medium gray. Orthographic, flat diffuse soft studio illumination, white painted body, sharp physical material detail, no dramatic shadows, no perspective, no angle, perfectly symmetrical, high fidelity like a professional automotive parts catalog. No captions, graphics or borders.
