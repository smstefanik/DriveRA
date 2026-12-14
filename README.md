# DriveRA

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

The 4.048-mile circuit has 14 turns. [Road America’s track notes](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_track_notes_2025.pdf) describe a 160-foot drop from the timing line to Kettle Bottoms, between the Kink and Canada Corner. There is a small crest beyond the timing line, so the full high-to-low range in the game is about 170 feet.

The elevation profile in `src/elevation.js` uses the public-domain USGS 3DEP terrain data plotted in [TRACK’s Road America profile](https://trackmotorsport.app/tracks/road-america/). The source samples are 25 metres apart. We read 324 points from the plotted trace, aligned the distances to the game’s turns, smoothed the lap with a periodic cubic spline and calibrated the drop to Kettle Bottoms. The track, pit lane, driving physics and nearby terrain share this profile. It approximates the road surface from terrain data. Local grades can differ from a pavement survey. The model gains about 45 feet from Turn 5 to Turn 6, compared with 40 feet in [Road America’s turn descriptions](https://www.roadamerica.com/faq).

Both driving cameras follow part of the road pitch over a moving 36-metre stretch. This keeps the horizon steadier and lets climbs and descents move through the frame. Free Flight retains manual pitch control.

The [official facility map](https://www.roadamerica.com/maps) informed the bridge locations. The [driver-view photo and aerial guide](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_detailed_reference_points.pdf) informed the right-hand pit entry and merge, gravel traps, tree lines and bridge profiles. [INDYCAR onboard footage](https://www.youtube.com/watch?v=w98BRwtZtWI) shows the tower and pit straight around 1:10, then the hillside and Corvette Bridge around 1:43–1:55. The model interpolates terrain between track elevations. Braking boards, scenery, grandstand locations, service roads, surface widths, grades and corners are approximate. The game is for entertainment.

The course outline and minimap are adapted from [Road America.svg by Will Pittenger](https://commons.wikimedia.org/wiki/File:Road_America.svg). The outline was simplified, smoothed, scaled and redrawn with new styling. The adapted outline is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Original procedural car and scenery, with McLaren-inspired colors and number 81. Oscar Piastri appears as the driver name. The helmet is generic. This is an unofficial local fan project. The opening artwork was made with [built-in imagegen](ART.md). Third-party licenses for [Three.js](assets/Three-LICENSE.txt) and [Barlow](assets/Barlow-LICENSE.txt) are included.
