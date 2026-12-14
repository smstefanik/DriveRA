# DriveRA

Open [DriveRA.html](DriveRA.html) in a WebGL 2 browser. The file includes the game, artwork, fonts and renderer. You can copy it to another computer and play offline.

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

## Local server and testing

Run `npm start` from the project directory and open [the local game](http://127.0.0.1:8181). The server listens only on this computer by default. For a phone on a trusted Wi-Fi network you can run `HOST=0.0.0.0 PORT=8182 npm start` and open the computer's LAN address on port 8182. Stop that server with Ctrl+C when done. Landscape works best on a phone.

The editable code is in `src/`, `index.html` and `style.css`. Run `npm ci` if dependencies are missing. Run `npm run build` after editing to rebuild the browser script and the offline file. The server serves only the game files. No publishing or remote service is required.

- `npm test` checks the circuit, lap counting, AI and game balance.
- `npm run test:browser` uses Chrome and the local server on port 8181 for offline launch, simulated touch and keyboard controls, restart, lap storage and results. Set `CHROME_PATH` if needed. The final two checks use an abbreviated run to the timing stripe.
- `node tests/preview.mjs` renders selected track views for inspection in /tmp.

## Circuit and credits

The track is an arcade interpretation. Its 4.048-mile length, 14 turns and 160 feet of vertical relief follow [Road America's track notes](https://www.roadamerica.com/sites/main/files/file-attachments/road_america_track_notes_2025.pdf). Heights are interpolated from [turn descriptions and elevations](https://www.roadamerica.com/faq). The [official facility map](https://www.roadamerica.com/maps) informed the bridge locations. Braking boards, scenery, surface widths, grades and corners are approximate. The game is for entertainment.

The course outline and minimap are adapted from [Road America.svg by Will Pittenger](https://commons.wikimedia.org/wiki/File:Road_America.svg). The outline was simplified, smoothed, scaled and redrawn with new styling. The adapted outline is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

Original procedural car and scenery, with McLaren-inspired colors and number 81. Oscar Piastri appears as the driver name. The helmet is generic. This is an unofficial local fan project. The opening artwork was made with [built-in imagegen](ART.md). Third-party licenses for [Three.js](assets/Three-LICENSE.txt) and [Barlow](assets/Barlow-LICENSE.txt) are included.
