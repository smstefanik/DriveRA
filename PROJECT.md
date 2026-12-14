# DriveRA development guide

DriveRA is a local, single-player browser game set at Road America in Elkhart Lake, Wisconsin. The next proposed phase is a graphics overhaul. The playable baseline includes the lidar-derived lap profile and a fix for a building that crossed the approach to Turn 14. Nothing has been published.

## What to preserve

- Keep the driving approachable. The car follows the circuit heading, shifts automatically and has generous grip. Steering chooses a line and counters drift. Braking and steering should reward skill.
- Keep unlimited time trials, three-lap races with seven AI opponents, assisted pit entry and exit, and car-free exploration. The pit lane is a drive-through with a 50 mph limiter.
- Support keyboard and mobile touch, switchable cockpit and chase cameras, and Free Flight with jumps to all 14 turns. Preserve the offline HTML build.
- Prioritize recognizable terrain, sightlines, braking boards and landmarks. The player car is a modern, McLaren-inspired number 81. Oscar Piastri is the displayed driver name. The helmet is generic.

## Run and verify

Use `npm ci` if dependencies are missing. Run `npm run build` after source changes, then `npm start` to serve [the game](http://127.0.0.1:8181). The server serves built files without a watch step. Open [DriveRA.html](DriveRA.html) directly to check offline play.

| Check | What it covers |
| --- | --- |
| `npm test` | Course continuity, grades, camera pitch, building clearance, lap timing, AI balance and pits |
| `npm run test:browser` | Chrome, offline startup, simulated touch, keyboard, pause, restart, lap storage and race results. Requires the server on port 8181 |
| `node tests/explore.mjs` | Offline flight, jumps, return to driving and pit controls |
| `node tests/preview.mjs` | Renders views to `/tmp` for manual inspection. Requires the local server |

Set `CHROME_PATH` if Chrome is outside the default macOS location. Headless checks verify behavior. Measure frame rate on real hardware.

## Code map

All module paths below are relative to [src](src/). The game uses JavaScript modules, Three.js and WebGL 2.

| Area | Entry points and responsibilities |
| --- | --- |
| Game loop | `game.js` handles menus, input, HUD, sound and animation frames. Driving updates use steps of at most 10 ms. Best lap and sound use `ra-best` and `ra-audio` in local storage. |
| Simulation | `racing.js` owns the driving session, AI, timing and pit assist. `flight.js` owns independent movement and ground clearance. |
| Circuit | `course.js` builds the horizontal plan and minimap. `elevation.js` applies the profile before computing surface directions. `sample(s, offset)` takes metres along the lap and metres to the right. It returns position, forward and right vectors, and curvature. |
| Scenery | `terrain.js` computes terrain, runoff widths, pit boundaries and tree locations. `world.js` renders the road, barriers, vegetation, sky and lighting. `facilities.js` places buildings, bridges, stands, crowds and pit equipment. |
| Rendering | `scene.js` manages the renderer, visibility, cars and camera selection. `camera.js` follows 45% of the grade in cockpit and 32% in chase over a 36 m window. This lets the road rise in the frame. `car.js` builds the car and wheel. `graphics.js` provides shared mesh and texture helpers. |

Edit `index.html`, `style.css`, assets and source modules. [bundle.js](bundle.js) uses esbuild to produce `drive.js` and embeds the script, styles, fonts and artwork into `DriveRA.html`. Commit both generated outputs with changes that affect them. New external assets need an offline packaging path and may need an update to the file allowlist in `server.js`.

## Track data and known limits

The horizontal plan and minimap derive from Will Pittenger’s circuit outline. The elevation comes from four USGS 3DEP one-metre lidar tiles sampled along the OpenStreetMap main loop through the Kink. See [sources, licenses and reproduction steps](README.md#circuit-and-credits).

[The CSV](data/road-america-elevation.csv) contains 6,438 readings at roughly one-metre intervals. [The generator](tools/elevation.py) exports every other smoothed height to `src/road-heights.js`. The mapped centreline is about 6,438 m long. The game’s 4.048-mile plan is about 6,515 m. Distance offsets align the turns while preserving vertical scale. If the plan changes, recheck these offsets, sign positions and scenery.

The profile estimates a 172 ft drop from the timing stripe to Kettle Bottoms and 175 ft of total relief. The circuit notes quote 160 ft. The game preserves the lidar values. Coverage predates the 2022 repave. Surrounding terrain and structures are modeled separately.

## Proposed graphics roadmap

1. **Establish a baseline.** Save matching cockpit, chase and flight views. Measure frame time, draw calls, load time and offline file size on desktop and a phone.
2. **Prototype the Turn 5 climb.** Improve asphalt, rubber buildup, curbs, roadside grass, nearby trees and shadows through Corvette Bridge. Compare the same camera positions before applying changes around the lap.
3. **Improve the car and landmarks.** Refine the cockpit, body materials, pit tower, bridges and grandstands against the references in the README. Keep the wheel display, braking boards and sightlines readable.
4. **Scale to devices.** Evaluate Ultra, High and Mobile presets using measured results. A 60 FPS desktop target is provisional. Keep distant vegetation inexpensive and check Free Flight for visible detail transitions.

For visual regression checks, compare both views at 2,415–2,600 m for the 10.3% Turn 5 climb, 5,625–5,770 m for the clear approach to Turn 14, and 6,120–6,300 m for the 12.3% front-straight climb and pit wall. Include new freestanding buildings in the tested footprint list in `facilities.js`.
