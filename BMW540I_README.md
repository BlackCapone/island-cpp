# BMW 540i Winter Drive

Three.js driving prototype added to this repository.

## Run locally

1. Put the supplied BMW model at `public/car.glb`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the Vite URL printed in the terminal.

## Controls

- W / Arrow Up: accelerate
- S / Arrow Down: brake / reverse
- A / Arrow Left and D / Arrow Right: steer
- C: switch camera

## Files

- `src/main.js`: renderer, controls, lights and driving loop
- `src/carRig.js`: BMW GLB loader and node mapping
- `src/world.js`: streamed winter road, snowbanks, lamp posts and instanced trees
- `src/style.css`: HUD and loading screen
- `index.html`: application entry point

This is an early prototype. Mirror reflections, full instrument-cluster animation and tire/suspension physics are not implemented yet. The existing repository README is intentionally preserved.