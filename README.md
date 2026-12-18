# DriveRA

See [PROJECT.md](PROJECT.md) for the architecture, track data decisions and proposed graphics roadmap.

Open [DriveRA.html](DriveRA.html) in a WebGL 2 browser. The file includes the game, artwork, fonts and renderer. You can copy it to another computer and play offline.

## Crestview Circle free drive

Select **Crestview Circle** in the location picker and choose **Start Free Drive**. The Atlas and Passat start in their respective garage bays with the other vehicle parked alongside. The door opens automatically. Hold Brake / R to back the Atlas out or Gas to drive the Passat forward. Other cars start in the driveway facing Westwood Drive. Red dots on the minimap mark the closures on North 144th Street toward Capitol Drive and on Newell, Hyland and Chesterwood Drives toward Lilly Road. Drive across lawns and backyards and through trees within the neighborhood perimeter. Buildings and parked cars remain solid. Mailboxes fall when struck. Restart restores them and returns the car to its starting spot.

[Driving preview](preview/brookfield.jpg) · [Emberwood Drive](preview/brookfield-emberwood.jpg) · [Newell Drive](preview/brookfield-newell.jpg)

The [street centerlines](data/brookfield-streets.json) and [simplified building footprints](data/brookfield-buildings.json) are derived from © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) and are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The neighborhood includes 186 homes, six detached garages and 14 commercial buildings. Google Street View informed the original home exteriors. The [nine additional homes](data/brookfield-homes.json) use rotated rectangles fitted to [US Structures via Waukesha County](https://gis.waukeshacounty.gov/host/rest/services/Structures/MapServer/1). [March 2024 aerial imagery](https://gis.waukeshacounty.gov/image/rest/services/RASTER/ORTHO2024/ImageServer) from SEWRPC and the Waukesha County Land Information Office informed roof shapes and driveways. Facade materials, colors, windows and garden details for those nine are estimates. Details hidden by trees or facing the backyard are estimates. Only the corner split-level has a working garage. Approach the garage along the driveway to raise the door and see the parked Atlas and Passat. You can return to your empty bay. The door closes when you leave. The models contain no panorama imagery. Building heights, roofs, materials, driveways, vegetation and road widths are estimates. [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) was accessed on 2026-12-18. The [height grid](data/brookfield-heights.json) samples the terrain at 16 m intervals. See [Mapzen attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).

To regenerate the local data, save the [OSM extract](https://api.openstreetmap.org/api/0.6/map?bbox=-88.098,43.079,-88.082,43.092) as `brook.osm` alongside the four Terrarium PNGs specified in [tools/brookfield.py](tools/brookfield.py). Run `python3 tools/brookfield.py INPUT_DIRECTORY` from the project root with npm dependencies installed, then `npm run build`. The hand-authored profiles in [brookfield-facades.json](data/brookfield-facades.json) and [neighbors.js](src/neighbors.js) use footprint centers as keys. If the footprints change, check the matches and update affected keys. Remove any duplicate county homes if the new OSM extract covers them. Run `npm test`, `node tests/brookfield.mjs` and `node tests/brookfield-garage.mjs` for collision and offline browser checks.

## Driving on a phone

Start in landscape with **Time Trial**. Hold Gas with your right thumb. Slide the wheel left or right with your left thumb. Move farther from center for tighter turns. Hold it steady to keep a gentle curve. Lift to straighten. Hold Brake after stopping to reverse.

Choose a difficulty in **Controls** or while paused. The camera button cycles through low chase, high chase and cockpit.

| Difficulty | Touch steering | Straightening | Rear grip |
| --- | --- | --- | --- |
| Easy (phone default) | Fine control near center | Strong | High |
| Medium (desktop default) | Quicker response | Light | Medium |
| Hard | Fast response | Off | Low |

**Auto acceleration**, **Auto braking** and **Racing line** are independent switches in Controls. All three start off on a fresh install. Changing difficulty leaves these switches alone. Upgrading keeps your camera and line preference and resets both pedals to manual.

Auto acceleration starts at GO. Auto braking slows you for corners. You still steer through turns, and you may need to brake for traffic. The racing line shows when to accelerate (green), ease off (yellow) or brake (red). Pit stops and Free Drive always use manual pedals.

When starting in landscape on a phone, DriveRA requests fullscreen if supported. To play without Safari tabs on iPhone, open the hosted game in Safari, tap **Share → Add to Home Screen**, turn on **Open as Web App**, then tap **Add**. Launch DriveRA from its icon. The HTTPS web build caches the game for offline use. The single-file build remains independent.

## Graphics

Open **Controls → Road America graphics**. Performance limits resolution and skips nearby foliage and spray. Balanced adds grass, layered canopies and tire effects. High adds moving sun shadows and periodically refreshed reflections. Ultra adds a larger shadow map, layered cloud lighting and, on compatible hardware, depth shading, heat shimmer and peripheral motion blur. Touch devices default to Mobile, which uses Performance effects and adjusts resolution toward 60 fps. Other devices default to High.

Choose **Summer** or **Autumn** and **Sun** or **Rain**. Rain changes the sky, reflections and spray while preserving the same driving physics and lap records. The cinema retains its night lighting.

## South Shore Cinema

Use the track selector above the title to choose **South Shore Cinema** in Oak Creek, then select **Start Free Drive**. Any garage car can explore the front lot, east parking rows and rear lane. Hold S, ↓ or the brake pedal after stopping to reverse. Pause and choose Restart to return to the entrance aisle.

The lot and building are approximate, based on [satellite imagery and Street View](https://www.google.com/maps/place/Marcus+South+Shore+Cinema/@42.9132414,-87.9344911,279m/data=!3m1!1e3!4m6!3m5!1s0x88051407d33af44b:0x7c8168dff9bee704!8m2!3d42.9129967!4d-87.9341471!16s%2Fg%2F1td7trq7) and [exterior photos](https://www.bigscreen.com/j/Oak-Creek-WI-Take-a-Look-at-Marcus-South-Shore-Cinema-Over/7309). The surrounding roads are scenery.

## Garage

Open **Garage**, choose a vehicle to preview it, then press **Select car**. You can switch vehicles from the main menu between sessions. Race and Time Trial use your selection. Each car has a separate best time, and the browser remembers your selection when local storage is available. Formula races have open-wheel opponents. Road races have a mixed field whose pace adjusts to the selected vehicle.

Choose Oscar Piastri’s #81 McLaren MCL40 or Max Verstappen’s #3 Red Bull RB22. Both use the same handling and race against the other team. The garage also offers eight road cars. These references informed the approximate body dimensions and wheelbases. Handling is tuned for gameplay.

| Model | Finish | Body |
| --- | --- | --- |
| [2013 Volkswagen Passat](https://www.edmunds.com/volkswagen/passat/2013/features-specs/) | Black | Sedan |
| [2018 Volkswagen Atlas](https://www.edmunds.com/volkswagen/atlas/2018/features-specs/) | White | SUV |
| [2009 Honda Odyssey](https://hondanews.com/en-US/honda-automobiles/releases/release-c0fe0dfee5573ce4bac3eb004c34bc52-2009-honda-odyssey-specifications-and-features) | Light blue | Minivan |
| [2003 Honda Element](https://hondanews.com/en-US/honda-automobiles/releases/release-a210260c9e9f42523fce50004c34c6b4-2003-honda-element-specifications) | Gray | SUV |
| [1999 Toyota Camry](https://www.edmunds.com/toyota/camry/1999/features-specs/) | Gray | Sedan |
| [1993 Ford Tempo](https://www.edmunds.com/ford/tempo/1993/coupe/features-specs/) | White | Two-door coupe |
| [1992 Geo Prizm](https://news.chevrolet.com/content/dam/company/no_search/heritage-archive-docs/vehicle-information-kits/geo/1992-GEO-Prizm.pdf#page=37) | Mauve | Four-door sedan |
| [1989 Ford Crown Victoria](https://www.automobile-catalog.com/car/1989/1493255/ford_ltd_crown_victoria_lx_4-door_sedan.html) | Light gray | Sedan |

## Free Flight

Choose **Free Flight** and **Start Free Flight** to explore without a car. At Road America, **Jump to** takes you to the pit straight, any of the 14 turns, or an overview of the whole course. At Crestview Circle, choose from ten street viewpoints or **Whole neighborhood**. The map arrow shows your location and heading. AGL is height above the terrain.

| Action | Keyboard and mouse | Touch |
|---|---|---|
| Move horizontally | W A S D | Left joystick |
| Look around | Drag or arrow keys | Drag across the view |
| Climb / descend | E / Q | ↑ / ↓ |
| Move faster | Hold Shift | Toggle Fast |
| Hide / show controls | H | — |
| Return to menu | Esc | Exit flight |

The camera stays above the ground but can pass through structures and trees. The grounds beyond the circuit and the small kart track are scenery.

## Driving

Choose Race for three laps against seven AI cars, or Time Trial for as many solo laps as you like. The best time trial lap is saved in local browser storage when available. Different browsers, file locations and server addresses may keep separate records.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Accelerate | W or ↑ | Gas |
| Brake / hold at a stop to reverse | S or ↓ | Brake / R |
| Steer | A and D or ← and → | Slide the wheel left or right. Lift to center. |
| Request or cancel a pit stop | B | Pit |
| Low chase, high chase or cockpit | C | Camera |
| Pause or resume | Esc or P | Pause and Resume |
| Race and Time Trial turn selector | J | Pause → Jump to turn |
| Retry the selected turn | R | Pause → Retry turn in Race or during practice |
| Previous / next turn | [ / ] | Choose on the turn map |
| Sound | M | Speaker on the menu or Sound while paused |

With automatic gas off, slide your right thumb between Gas and Brake. Lift to coast.

In Race or Time Trial, pick a numbered turn and choose how far before it to start and at what speed. Jump & drive remembers these settings. The car starts centered with fresh tires and no damage, limited to its top speed. In Race, only your car moves to the selected approach on the current lap. The clock and opponents continue, so jumping can change your position. The lap 2 pit requirement still applies. In Time Trial, the practice run cannot set a record. Timing restarts when you cross the start line.

In Race, five pairs of red lights come on one column at a time. All go out together after a variable hold. The engine revs automatically on the grid. Wait for lights out before pressing the gas. Even a quick tap before the start makes the car lurch forward at lights out, then stall for 1.2 seconds while rivals launch. Power returns gradually over the next 0.8 seconds. Time Trial keeps its three-second countdown. Your first lap timer starts at the stripe. Race time includes the run from the grid.

Open **Controls** or pause while driving to change **Driving difficulty**. You steer on every difficulty. Easy reduces rear slide, Medium (the desktop default) allows moderate slides and Hard lets the rear step out the most. The browser remembers the setting across races and time trials. Forward gears shift automatically. Hold the brake after stopping to select **R**. Steer as you back up, then release the brake to stop or press the gas to return to forward drive.

For a fast lap, brake in a straight line and unwind the wheel as you accelerate. For a slide, turn sharply under power or carry the brakes into the bend. Ease off the pedal, briefly steer opposite the turn, then straighten up as the rear settles. Long slides scrub speed and wear the tires.

Watch the rear tires in chase view. Hard braking and slides leave rubber on the pavement. Grass and gravel pick up tire tracks and throw dust, even if only one wheel goes off. The oldest marks disappear as new ones replace them.

Choose a line, brake before turning and ease back on the gas if you run wide. Tires wear faster under heavy cornering and in the runoff. Grass and gravel reduce grip and slow the car. Brake lights illuminate on your car and on braking rivals. The engine uses the original synthesized engine sound.

Watch the tire and damage percentages by the speedometer. Hard impacts with a barrier or another car can trigger a spin, sparks and a brief loss of control. Damage reduces power and top speed. After a spin, accelerate gently and steer back toward the asphalt.

### Pit lane

In a race, **complete a stop on lap 2**. Team radio calls “Box, box.” early in the lap and again before pit entry. Missing the stop adds 60 seconds to your race time and can change your finishing position. A stop on a different lap does not count. The seven rivals pit on lap 2 too. Time trials have no required stop.

Press **B** or tap **Pit** anywhere on the lap to book the next stop. Repeat to cancel before entry. You can also steer right across the pit entry line after Turn 14 without booking. Requests after the split carry over to the next entry. Both Race and Time Trial allow repeat visits.

Even with a booking, steer right after Turn 14 to enter the lane. The limiter holds you to 70 mph. Steer toward your crew on the right and follow the alignment prompts. Brake when prompted and bring the white pointer to rest in the green band. If you stop short, ease forward. If you overshoot, release the gas and hold **S**, **↓** or **Brake / R** to back up. Release the brake in the green band to stop.

The timer starts when the car stops on its marks. A tire change and damage repair normally take 4.20 seconds. A tire fitting problem has a 15% chance of adding 1–3 seconds. Accelerate on the green **GO** light for an automatic burnout as you leave the box. Steer left to merge once the wall ends. The pit lane crosses the timing line and counts the lap.

## Local server and testing

Run `npm start` from the project directory and open [the local game](http://127.0.0.1:8181). The server listens only on this computer by default. For a phone on a trusted Wi-Fi network you can run `HOST=0.0.0.0 PORT=8182 npm start` and open the computer's LAN address on port 8182. Stop that server with Ctrl+C when done. Landscape works best on a phone.

The editable code is in `src/`, `index.html` and `style.css`. Run `npm ci` if dependencies are missing. Run `npm run build` after editing to rebuild the browser script, service worker and offline file. The server serves only the game files. No publishing or remote service is required.

- `npm test` checks the circuit, grades, camera pitch, pit lane, lap counting, AI and game balance.
- `node tests/mobile.mjs` checks the cached app offline, fullscreen help, analog steering, difficulty, independent assists and all three cameras with a mobile Chrome viewport and the local server.
- `npm run test:browser` uses Chrome and the local server on port 8181 for offline launch, simulated touch and keyboard controls, restart, lap storage and results. Set `CHROME_PATH` if needed. The final two checks use an abbreviated run to the timing stripe.
- `node tests/garage.mjs` checks car selection, saved preferences, cockpit and chase views, and all eight markers on the race map. It uses Chrome and the local server.
- `node tests/pit.mjs` renders braking and pit service stages in Chrome using the local server. `node tests/audio.mjs` checks the synthesized engine at idle, near redline and muted.
- `node tests/explore.mjs` checks the offline flight controls, jumping to viewpoints, returning to a time trial and requesting or cancelling pit entry.
- `node tests/preview.mjs` renders selected track views for inspection in /tmp.

## Circuit and credits

The 4.048-mile circuit has 14 turns. [Road America’s track notes](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_track_notes_2025.pdf) describe a 160-foot drop from the timing line to Kettle Bottoms. The game now uses the heights from four USGS 3DEP one-metre lidar terrain tiles directly. These give an estimated 172-foot drop from the stripe and 175 feet from the highest point. The climb out of Turn 5 rises about 45 feet from valley floor to crest and peaks near 10.3%. The front straight peaks near 12.3%.

[Elevation samples](data/road-america-elevation.csv) give distance along the mapped centreline from the timing stripe, median height and smoothed elevation above the vertical datum, and smoothed grade. Each row represents about one metre along the route. Data precision in the file is retained for interpolation. The one-metre grid spacing describes horizontal resolution. Elevation accuracy varies by location. The [2019 lidar coverage](https://geospatialhub-shebco.hub.arcgis.com/pages/rest-services) predates the [2022 repave](https://www.roadamerica.com/article/road-america-announces-repave-project-completion). These heights approximate the racing surface.

The mapped centreline measures 6,438 m. The game uses a 6,515 m plan. `src/elevation.js` aligns the profile to the turns, adjusts horizontal distances between them and sets the valley floor to world zero. It preserves the vertical scale. The road, pit lane and driving physics share the profile. Terrain away from the road is modeled separately.

### Width and map

The game models the separation between the centres of the painted edge lines. Widths are estimated from [Sheboygan County’s 2025 orthophotos](https://gis2.sheboygancounty.com/publicgis1/rest/services/Imagery/Ortho2025/ImageServer). Cross-sections perpendicular to the mapped route were inspected at roughly one-metre intervals. The strongest paint peaks were checked against adjacent sections to exclude pit walls, other markings and shadows. Rounded representative widths in `src/course.js` blend smoothly between stations. Obscured areas and merges are approximations. No aerial images ship with the game.

Most of the course measures about 8.8–9.1 m between painted lines, widening to about 9.4–9.55 m near the grid. The model allows another 12 cm of asphalt per side from the stripe centre. Curbs, pit apron and runoff are separate. The [2024 motorcycle circuit inspection](https://www.motoamericaregistration.com/PDF/2024/Rdam/Road%20America%20Circuit%20Report%202024.pdf) lists a 45 ft minimum which conflicts with the visible line spacing. These estimates describe the markings, with no claim of survey accuracy.

Race dots follow lap distance on the centreline, including during pit stops and excursions. Free Flight uses the camera’s actual map position. Each SVG references a shared path without an extra viewport transform.

### Reproducing the profile

The generated profile ships with the game. Rebuilding it is optional. Use Python with NumPy, SciPy, pyproj, tifffile and imagecodecs. Run `python tools/elevation.py INPUT_DIRECTORY` with these files in the input directory.

- The original USGS GeoTIFFs for [x41y485](https://www.sciencebase.gov/catalog/item/64018f1ad34e692988118ec2), [x41y486](https://www.sciencebase.gov/catalog/item/64018f19d34e692988118ec0), [x42y485](https://www.sciencebase.gov/catalog/item/64018f10d34e692988118eac) and [x42y486](https://www.sciencebase.gov/catalog/item/64018f10d34e692988118eaa) from `WI_Oshkosh_3Rivers_2018_D19`, UTM zone 16N, NAD83.
- [Road America OSM extract](https://api.openstreetmap.org/api/0.6/map?bbox=-88.020,43.786,-87.975,43.810) saved as `road-america.osm`. Centreline data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The derived profile data is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The script identifies the route by way IDs and starts at node 4317202676. Future map edits may require updating those IDs.

The script takes the median of five parallel traces spaced one metre apart across the track, then applies a Gaussian filter with a six-metre standard deviation across the lap seam. It writes the CSV and every other smoothed sample to `src/road-heights.js`. Run `npm run build` to update the browser and offline copies.

### Cameras and scenery

All three driving cameras follow part of the road pitch over a moving 36-metre stretch. This keeps the horizon steadier and lets climbs and descents move through the frame. Free Flight retains manual pitch control.

The [official facility map](https://www.roadamerica.com/maps) informed the bridge locations. The [driver-view photo and aerial guide](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_detailed_reference_points.pdf) informed the right-hand pit entry and merge, gravel traps, tree lines and bridge profiles. [INDYCAR onboard footage](https://www.youtube.com/watch?v=w98BRwtZtWI) shows the tower and pit straight around 1:10, then the hillside and Corvette Bridge around 1:43–1:55. The model interpolates terrain between track elevations. Braking boards, scenery, grandstand locations, service roads, surface widths, grades and corners are approximate. The game is for entertainment.

The course outline and minimap are adapted from [Road America.svg by Will Pittenger](https://commons.wikimedia.org/wiki/File:Road_America.svg). The outline was simplified, smoothed, scaled and redrawn with new styling. The adapted outline is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Original procedural cars and scenery. The Formula cars use driver names and generic helmets. This is an unofficial local fan project. The [garage still](assets/garage.jpg) uses the in-game car and crew. See [artwork notes](ART.md). Third-party licenses for [Three.js](assets/Three-LICENSE.txt) and [Barlow](assets/Barlow-LICENSE.txt) are included.
