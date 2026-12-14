# Diamond Sweeper

Find eight diamonds on an 8 × 8 board. Each tile you open costs one point. The last empty tile shows a directional hint. Your final score is the number of unopened tiles.

## Play

Select a tile with a pointer, or focus it with Tab and press Enter or Space. Open **Move history** to rewind. Choosing a tile from an earlier position replaces the later moves.

**Save game** stores the selected position in this browser. Reload to resume. **New game** clears the save and starts a fresh board. If storage is unavailable you can still play in the current tab.

## Develop

Use Node.js 24.15 or later in the 24.x series and npm.

```sh
npm ci
npm start
```

Open [the development board](http://localhost:3000/Diamond-Sweeper/). Run `npm test` to check board generation and `npm run build` to produce the offline-capable app in `build/`.

## Hosting

Netlify builds from `netlify.toml` and serves the app at the domain root. To reproduce that build locally run `NETLIFY=true npm run build`. The default build uses the GitHub Pages path `/Diamond-Sweeper/`. The `npm run deploy` command publishes that build to the Pages branch.
