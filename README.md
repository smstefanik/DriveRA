# DriveRA

See [PROJECT.md](PROJECT.md) for the architecture, track data decisions and proposed graphics roadmap.

Open [DriveRA.html](DriveRA.html) in a WebGL 2 browser. The file includes the game, artwork, fonts and renderer. You can copy it to another computer and play offline.

## Free Flight

Choose **Free Flight** and **Start Free Flight** to explore without a car. The **Jump to** menu takes you to the pit straight, any of the 14 turns, or an overview of the whole course. The map arrow shows your location and heading. AGL is height above the terrain.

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
| Brake | S or ↓ | Brake |
| Steer | A and D or ← and → | Left and right arrows |
| Cockpit or chase | C | Camera |
| Pause or resume | Esc or P | Pause and Resume |
| Sound | M | Speaker on the menu or Sound while paused |

The car shifts automatically and follows the heading of the circuit. Steer to choose your line, counter cornering drift and pass rivals. Use the red brake prompt and the numbered boards as a guide. Grass slows the car and wall contact costs speed. The race starts on the grid. Your first lap timer starts at the stripe. Race time includes the run from the grid to the stripe.

### Pit lane

Request the pits before the split after Turn 14. Tap Pit again before entry to cancel. The driving assist guides the car to the right, slows it to a game limit of 50 mph, and guides the merge before Turn 1. Keep accelerating to drive through. Steering within the lane and braking remain available. The timing line still counts your lap. The pit lane is optional in both modes. There is no automated service stop or tire strategy.

## Local server and testing

Run `npm start` from the project directory and open [the local game](http://127.0.0.1:8181). The server listens only on this computer by default. For a phone on a trusted Wi-Fi network you can run `HOST=0.0.0.0 PORT=8182 npm start` and open the computer's LAN address on port 8182. Stop that server with Ctrl+C when done. Landscape works best on a phone.

The editable code is in `src/`, `index.html` and `style.css`. Run `npm ci` if dependencies are missing. Run `npm run build` after editing to rebuild the browser script and the offline file. The server serves only the game files. No publishing or remote service is required.

- `npm test` checks the circuit, grades, camera pitch, pit lane, lap counting, AI and game balance.
- `npm run test:browser` uses Chrome and the local server on port 8181 for offline launch, simulated touch and keyboard controls, restart, lap storage and results. Set `CHROME_PATH` if needed. The final two checks use an abbreviated run to the timing stripe.
- `node tests/explore.mjs` checks the offline flight controls, jumping to viewpoints, returning to a time trial and requesting or cancelling pit entry.
- `node tests/preview.mjs` renders selected track views for inspection in /tmp.

## Circuit and credits

The 4.048-mile circuit has 14 turns. [Road America’s track notes](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_track_notes_2025.pdf) describe a 160-foot drop from the timing line to Kettle Bottoms. The game now uses the heights from four USGS 3DEP one-metre lidar terrain tiles directly. These give an estimated 172-foot drop from the stripe and 175 feet from the highest point. The climb out of Turn 5 rises about 45 feet from valley floor to crest and peaks near 10.3%. The front straight peaks near 12.3%.

[Elevation samples](data/road-america-elevation.csv) give distance along the mapped centreline from the timing stripe, median height and smoothed elevation above the vertical datum, and smoothed grade. Each row represents about one metre along the route. Data precision in the file is retained for interpolation. The one-metre grid spacing describes horizontal resolution. Elevation accuracy varies by location. The [2019 lidar coverage](https://geospatialhub-shebco.hub.arcgis.com/pages/rest-services) predates the [2022 repave](https://www.roadamerica.com/article/road-america-announces-repave-project-completion). These heights approximate the racing surface.

The mapped centreline measures 6,438 m. The game uses a 6,515 m plan. `src/elevation.js` aligns the profile to the turns, adjusts horizontal distances between them and sets the valley floor to world zero. It preserves the vertical scale. The road, pit lane and driving physics share the profile. Terrain away from the road is modeled separately.

### Reproducing the profile

The generated profile ships with the game. Rebuilding it is optional. Use Python with NumPy, SciPy, pyproj, tifffile and imagecodecs. Run `python tools/elevation.py INPUT_DIRECTORY` with these files in the input directory.

- The original USGS GeoTIFFs for [x41y485](https://www.sciencebase.gov/catalog/item/64018f1ad34e692988118ec2), [x41y486](https://www.sciencebase.gov/catalog/item/64018f19d34e692988118ec0), [x42y485](https://www.sciencebase.gov/catalog/item/64018f10d34e692988118eac) and [x42y486](https://www.sciencebase.gov/catalog/item/64018f10d34e692988118eaa) from `WI_Oshkosh_3Rivers_2018_D19`, UTM zone 16N, NAD83.
- [Road America OSM extract](https://api.openstreetmap.org/api/0.6/map?bbox=-88.020,43.786,-87.975,43.810) saved as `road-america.osm`. Centreline data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The derived profile data is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The script identifies the route by way IDs and starts at node 4317202676. Future map edits may require updating those IDs.

The script takes the median of five parallel traces spaced one metre apart across the track, then applies a Gaussian filter with a six-metre standard deviation across the lap seam. It writes the CSV and every other smoothed sample to `src/road-heights.js`. Run `npm run build` to update the browser and offline copies.

### Cameras and scenery

Both driving cameras follow part of the road pitch over a moving 36-metre stretch. This keeps the horizon steadier and lets climbs and descents move through the frame. Free Flight retains manual pitch control.

The [official facility map](https://www.roadamerica.com/maps) informed the bridge locations. The [driver-view photo and aerial guide](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_detailed_reference_points.pdf) informed the right-hand pit entry and merge, gravel traps, tree lines and bridge profiles. [INDYCAR onboard footage](https://www.youtube.com/watch?v=w98BRwtZtWI) shows the tower and pit straight around 1:10, then the hillside and Corvette Bridge around 1:43–1:55. The model interpolates terrain between track elevations. Braking boards, scenery, grandstand locations, service roads, surface widths, grades and corners are approximate. The game is for entertainment.

The course outline and minimap are adapted from [Road America.svg by Will Pittenger](https://commons.wikimedia.org/wiki/File:Road_America.svg). The outline was simplified, smoothed, scaled and redrawn with new styling. The adapted outline is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Original procedural car and scenery, with McLaren-inspired colors and number 81. Oscar Piastri appears as the driver name. The helmet is generic. This is an unofficial local fan project. The opening artwork was made with [built-in imagegen](ART.md). Third-party licenses for [Three.js](assets/Three-LICENSE.txt) and [Barlow](assets/Barlow-LICENSE.txt) are included.
