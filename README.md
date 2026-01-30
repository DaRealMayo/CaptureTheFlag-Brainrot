# Capture The Flag (Canvas)

A browser-based capture-the-flag game rendered on an HTML5 canvas. The server is a small Express app that serves the static client and an EJS view. The game logic runs entirely in the browser.

## What the main script does

The core client logic is in [public/main.js](public/main.js). It initializes the canvas, loads assets, collects player setup, and runs the game loop.

### Startup flow

- Reads the canvas and HUD elements (coordinates, biome, and victory text).
- Resizes the canvas to the current window size and calculates `tile_size` and visible grid width.
- Prompts the player for:
  - `name` (required, max 15 chars)
  - `team` ("Red" or "Blue")
  - `starting location` (1–8 for Red, 9–16 for Blue)
  - `icon` (1–8, mapped to player images)
- Maps the chosen location to global map coordinates and creates the local player.
- Randomly places a red flag (locations 1–8) and a blue flag (locations 9–16).

### Controls

- Arrow keys: move the player.
- Space: attack (triggers a short hit effect and damages nearby entities/players).

### Main loop

`main()` is a requestAnimationFrame loop that:

- Clears the canvas.
- Updates the HUD:
  - Team/name
  - Global coordinates
  - Dominant biome in the visible region
  - Level, health, and experience
  - Flag positions and victory state
- Draws the world tiles for the visible region.
- Spawns and updates entities.
- Updates both flags and the player state.
- Draws victory text if a team has won.

## Game mechanics (client-side)

### World and biomes

- [public/assets/world.js](public/assets/world.js) is a large 2D map of hex color values.
- [public/assets/functions.js](public/assets/functions.js) converts tile colors to biome names and draws the visible world section.

### Players

- [public/assets/entity.js](public/assets/entity.js) defines `Player`.
- Players have level, experience, health, attack, and regen.
- Movement updates local tile coords and shifts the global map window when crossing edges.

### Entities

- `Entity` instances are biome-themed NPCs with random movement and attacks.
- `entityhandler()` spawns and despawns entities around active players.

### Flags and victory

- `flag` objects are placed randomly on each team’s side.
- A player captures the enemy flag by stepping on it and wins by returning to their own flag.

### Assets

- [public/assets/images.js](public/assets/images.js) loads player portraits, character sprites, hit effect, and flag images.
- The HTML view preloads images by including them in a hidden container.

## Project structure

- [server.js](server.js): Express server and EJS view rendering.
- [views/index.ejs](views/index.ejs): HTML shell, canvas, HUD labels, and asset preloads.
- [public/main.js](public/main.js): Game initialization, input, and main loop.
- [public/assets/](public/assets/): World data, game logic helpers, entities, and images.
- [public/style.css](public/style.css): Basic styles (hides preload image block, disables scrolling).

## Running the project

1. Install dependencies:
   - `npm install`
2. Start the server:
   - `node server.js`
3. Open http://localhost:3000

## Notes

- The project runs fully client-side after the page loads.
- The canvas is resized to the window dimensions and reflows on resize.
- There is no multiplayer server synchronization; all gameplay is local to the browser session.
