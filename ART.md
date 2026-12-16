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
The Crown Victoria and Honda Element use white Wisconsin plates reading GETOCRZR and SGTFATSO respectively.

## 2018 Atlas exterior

The white Atlas now uses a dedicated exterior in `src/atlas/body.js`. The player keeps the working dashboard, steering and mirror. The lower-detail Atlas skips the interior and uses the same white finish as the player. The fascia artwork is a generated photographic approximation. It is embedded as a JPEG data URI in `src/atlas/fascia-image.js`. The shared UV layout also drives normal, roughness and rear brake emissive maps generated by `src/atlas/materials.js`.

Regenerate with `node tools/atlas-preview.mjs`, `node tools/export-cars.mjs atlas`, `node tools/garage.mjs atlas` and `npm run build`. The four review views in `preview/` are rendered directly from the game mesh under studio lighting.

### Built-in image generation prompt for the fascia sheet

Create one square photographic UV texture sheet for a 3D automotive model. Two stacked equally sized extremely sharp real studio photographic closeups, upper half is a straight-on dead center level FRONT view of a white US market 2018 Volkswagen Atlas SEL VR6 SUV, lower half is a straight-on dead center REAR of the same vehicle. First generation PRE FACELIFT 2018 design with the big round VW badge, two chrome horizontal bars integrating into rectangular twin LED headlamps, classic black lower grille and rectangular fog lights, rear red geometric lamps with chrome bar across tailgate and round VW badge. Original 2018, NO new illuminated light strip. Blank white license plate recess on rear, no front plate. Crop each shot tightly from just above the lights to just below the bumper, so we see the complete bumper and lamps side to side, only a sliver of hood or rear glass at top and NO wheels, no ground, no cabin. Both full widths fit with tiny margins on medium gray. Orthographic, flat diffuse soft studio illumination, white painted body, sharp physical material detail, no dramatic shadows, no perspective, no angle, perfectly symmetrical, high fidelity like a professional automotive parts catalog. No captions, graphics or borders.

## Atlas cabin and paint

The Atlas uses a shared pearl enamel with matching clearcoat and roughness on the body and the painted parts of its UV-mapped ends. Mirrored exterior sheets have outward-facing normals so that shadows are consistent. The dashboard and wheel textures are embedded in `src/atlas/cabin-images.js`. The navigation map is decorative. The gauges, steering and rearview mirror remain live. The interior studio view in `preview/atlas-interior.jpg` shows the full dashboard from between the front seats. The in-game view in `preview/atlas-cockpit.jpg` uses the actual driver camera.

### Dashboard prompt used with built-in image generation

Single very wide landscape, 3:1 panoramic photographic texture map of the complete front dashboard fascia of a 2018 Volkswagen Atlas SEL US market left-hand-drive SUV, captured in neutral bright diffuse studio light. Orthographic, exactly centered straight on, no angle, rectified flat for UV projection. Front surfaces only. Edge to edge from left vent to right vent. Crop tightly just above the top of the dashboard and just under the climate knobs. No steering wheel, no steering column, no stalks, no gear lever or console, no seats, no windshield, no background scenery, no doors. Charcoal black soft grain dash upper, thin brushed satin silver aluminum fascia strip with horizontal subtle texture stretching left to right, dark graphite glovebox with handle. At x=7% small rectangular horizontal slatted driver's side vent with chrome surround. At x=26% empty dark recessed black instrument cluster binnacle with a gentle curved brow, NO dials or instruments here, blank opening for the live gauges to be composited. Exactly at image center (x=50%) gloss black VW infotainment unit, a wide color touchscreen displaying a tasteful OEM road navigation map with two small physical round knobs and vertical rows of buttons, flanked on either side by narrow upright air vents with silver surrounds. Just BELOW this screen an integrated black climate panel with three elegant round metallic temperature knobs and delicate white labels, red and blue accents. Passenger side long continuous satin silver horizontal decorative trim with very fine grain, slim chrome bottom edge, passenger vent at x=93%, black glovebox below. Detailed real car interior catalog photography, premium and clean, precise materials with subtle highlights, no lens distortion, no captions or watermarks.

### Wheel prompt used with built-in image generation

A single studio photographic texture asset on a transparent background. Exact straight-on orthographic view of an isolated OEM 2018 Volkswagen Atlas SEL US model leather three-spoke steering wheel, exactly circular, perfectly centered and level. Entire wheel from rim to rim fills the square frame, with a tiny margin. Front surface visible as seen by the driver. Accurate original pre-2020 chrome round VW emblem on the gently curved black center airbag, fine pebbled black leather with stitched rim, left and right gloss black multifunction switch pads with crisp white button symbols and thin satin silver edges. Slim tapering metallic silver trim on the lower V spoke. Clean realistic industrial product catalog shot, neutral soft light, sharp contours, no perspective, no cast shadows. Transparent outside rim and through each of the open gaps between spokes. No car, instrument panel, column or hands.

## Fleet surfaces and steering controls

Generated with OpenAI image generation. The embedded sources in `src/road/texture-images.js` are keyed by vehicle ID. The road sheets were converted to JPEG at quality 92. The wheel grid retains PNG alpha. The game applies vehicle paint, brake illumination, personalized plates and live instrumentation separately. These illustrations approximate period details.

Run `node tools/fleet-preview.mjs` to render the front, rear and interior views in `preview/fleet-*.jpg`. The preview uses the same geometry as the game, a neutral studio environment and a wider cabin view. Pass `touring`, `classic` or `formula` for one sheet.

The crop coordinates and paint masks are in `src/road/skins.js`. The lighter opponent cars use the same bumper art at one third of the player resolution. `src/road/dashboard.js` contains the shared dashboard, steering wheel, door and console surfaces. The Atlas keeps its own dashboard and wheel images.

### passat

A single square photoreal UV texture sheet for a game model of a 2013 Volkswagen Passat SE US-market NMS sedan. thin chrome slatted wide VW grille and rectangular headlights. Black and silver cabin, brushed aluminum and analog clock. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### odyssey

A single square photoreal UV texture sheet for a game model of a 2009 Honda Odyssey EX US market minivan, third generation, slim horizontal chrome Honda grille, long swept headlights. rear horizontal wide lamps. Gray minivan dashboard, silver central radio console and dash mounted shifter. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### element

A single square photoreal UV texture sheet for a game model of a 2003 Honda Element EX, first model year. square headlights, large dark gray unpainted plastic bumper and grille, rear black tailgate trim and tall red lamps. dashboard with circular vents and silver and blue center stereo controls. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### camry

A single square photoreal UV texture sheet for a game model of a 1999 Toyota Camry LE XV20 US sedan, slim center grille with Toyota emblem, amber corner lights, red horizontal trunk lamp trim. Charcoal gray late 90s dashboard with cassette player. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### tempo

The 1993 Tempo GL coupe uses a painted two-slot grille and clear corner lamps from `src/road/ford.js`. The original sheet supplies the rear and dashboard. The Wisconsin plate reads `4N6 XC`.

A single square photoreal UV texture sheet for a game model of a 1992 Ford Tempo GL two door US coupe, blue Ford oval, slim horizontal grille, amber front corners and wide rectangular rear lamps. Classic 1992 burgundy red dashboard with cassette player. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### prizm

A single square photoreal UV texture sheet for a game model of a 1992 Geo Prizm four-door first-generation US sedan (based on 1991 Toyota Corolla E90), Geo logo, thin black trim, amber corner lights. Dark gray early 1990s dashboard with horizontal vents and cassette player. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### crown

Both ends use the profiles and canvas artwork in `src/road/ford.js`. The original sheet below still supplies the dashboard.

A single square photoreal UV texture sheet for a game model of a 1989 Ford LTD Crown Victoria sedan US, classic boxy original Panther, large rectangular chrome vertical-bar grille, four rectangular sealed beam headlights, chrome bumpers, segmented red tail lamps. Warm gray dashboard with walnut woodgrain rectangular 1980s fascia and cassette radio. Sheet has exactly THREE SEPARATE stacked horizontal bands of equal height, no borders, no captions. Upper third: dead straight level orthographic front fascia of this car in pure white paint, tightly cropped from hood edge just above headlights down to bottom of front bumper, include complete grille and headlights. No front license plate. Middle third: orthographic rear fascia of the same white car cropped from trunk lid edge right above taillights to bottom of rear bumper, centered blank white license plate. Both full bumper widths reach left and right image edges. NO wheels or windshield, no roof, no side views, no ground, no cabin visible in those two strips. Lower third: dead straight orthographic front-facing photograph of the entire dashboard inside this left-hand-drive car from left air vent to right air vent, completely removed steering wheel, NO steering wheel. Empty black recessed gauge opening on the left for live instruments. Detailed period correct center stack radio, knobs, AC controls, upholstery and glovebox. No windshield or seats. All three strips must fill the entire width and height. Professional parts catalog photography. Flat diffuse neutral studio light to minimize shadows, realistic chrome glass and plastic materials, sharp precision, no perspective. White painted exterior body on a mid gray background.

### wheelGrid

A square 3x3 EXACT regular grid of 9 carefully isolated photoreal steering wheels, perfectly straight-on driver view, holes fully transparent, no background, no shadows outside, no text labels outside wheels. Each wheel centered in its equal square cell, using 94% of cell width. All road wheels perfectly round with original horn emblems and leather grain. Row one from left: 2013 black VW Passat silver multifunction wheel, 2009 gray Honda Odyssey 4 spoke, 2003 black Honda Element. Row two: 1999 gray Toyota Camry 4 spoke, 1992 burgundy Ford Tempo airbag wheel, 1992 charcoal Geo Prizm two spoke. Row three: 1989 dark brown Crown Victoria Ford horizontal wide horn pad two spoke, modern McLaren F1 rectangular racing steering wheel with black grips colorful knobs and large black blank central LCD, Red Bull F1 rectangular racing wheel colorful knobs and large black blank central LCD. equal centers exactly at 1/6, 1/2, 5/6. Transparent cutouts.

## Road America advertising

The tiles in `src/sponsor-art.js` run left to right, four per row. Each tile includes a billboard and a wide panel. Placements are fictional. No endorsement is implied.

- [bosch](https://upload.wikimedia.org/wikipedia/commons/1/16/Bosch-logo.svg)
- [brembo](https://upload.wikimedia.org/wikipedia/commons/8/82/Brembo_logo_%282022%29.svg)
- [castrol](https://upload.wikimedia.org/wikipedia/commons/4/40/Castrol_logo_2023.svg)
- [culvers](https://upload.wikimedia.org/wikipedia/commons/2/25/Culver%27s_Logo.svg)
- [fleet](https://upload.wikimedia.org/wikipedia/commons/a/a8/Fleet_Farm_logo.svg)
- [goodyear](https://upload.wikimedia.org/wikipedia/en/c/cc/Goodyear_Logo_2025.svg)
- [harley](https://upload.wikimedia.org/wikipedia/commons/b/bb/Harley_Davidson_orange_logo.svg)
- [leinenkugels](https://upload.wikimedia.org/wikipedia/en/6/68/Jacob_Leinenkugel_Brewing_Company.png)
- [michelin](https://upload.wikimedia.org/wikipedia/en/2/25/Michelin_%282017%29.svg)
- [miller](https://upload.wikimedia.org/wikipedia/en/f/f3/MillerLite2014.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled)
- [milwaukee](https://upload.wikimedia.org/wikipedia/commons/d/de/Milwaukee_Logo.svg)
- [mobil](https://upload.wikimedia.org/wikipedia/commons/5/5c/Mobil1_logo.png)
- [pirelli](https://upload.wikimedia.org/wikipedia/commons/b/b9/Pirelli_-_logo_full_%28Italy%2C_1997%29.svg)
- [porsche](https://cdn.worldvectorlogo.com/logos/porsche-1.svg)
- [shell](https://upload.wikimedia.org/wikipedia/en/e/e8/Shell_logo.svg)
- [tag](https://upload.wikimedia.org/wikipedia/commons/d/de/TAG_Heuer_Logo.svg)
- [weathertech](https://upload.wikimedia.org/wikipedia/commons/a/a7/Weathertech_Logo.png)
- [corvette](https://cdn.worldvectorlogo.com/logos/corvette.svg)
- [johnsonville](https://cdn.worldvectorlogo.com/logos/johnsonville.svg)
- [kohler](https://cdn.worldvectorlogo.com/logos/kohler.svg)
- [kwik](https://www.roadamerica.com/sites/main/files/main-images/kwik_trip_box.jpg?1636047617)
- [menards](https://upload.wikimedia.org/wikipedia/commons/e/e0/Menards_Stripe_Logo.svg)
- [mission](https://www.roadamerica.com/sites/main/files/main-images/mission_foods_logo_.png?1695241040)
- [motul](https://www.roadamerica.com/sites/main/files/main-images/motul_logo.svg_.png?1750973066)
- [rolex](https://upload.wikimedia.org/wikipedia/commons/f/f4/Logo_da_Rolex.png)
- [sargento](https://www.roadamerica.com/sites/main/files/main-images/sargento_1342x398_0.png?1636047617)
- [snap](https://cdn.worldvectorlogo.com/logos/snap-on.svg)
- [corvetteText](https://cdn.worldvectorlogo.com/logos/corvette-2.svg)
- Pump Log, Mow Log and Water Log use the existing app artwork in `src/billboard-icons.js`. DriveRA uses the game title.
