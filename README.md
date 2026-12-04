# The Sandbox Arcade Cabinet for Decentraland

A drop-in arcade cabinet for Decentraland SDK7 scenes that sends players to your game on The Sandbox.

The cabinet plays a looping trailer of your game on its screen. When a player clicks it, Decentraland asks them to confirm, then opens your Sandbox game in a new browser tab. Sandbox games run in the browser with no download, so players go from your scene to playing in a few seconds.

## Features

- Neon arcade cabinet built from SDK primitives, so you don't need a 3D model
- Looping video trailer on a glowing screen
- Marquee title on top and a "Click to Play" sign
- Click or tap to launch your Sandbox game, with the hover text "Play on The Sandbox"
- One function call to place it, with optional rotation
- Place as many cabinets as you like

## Why a launcher and not an embedded game?

Decentraland scenes can't show a live, interactive web page. There's no iframe or in-world browser. A scene can open an external link, so the cabinet works as a portal: the trailer shows the game, and a click takes the player to it.

Decentraland only allows external links from an explicit click on an entity. Players always see a confirmation screen before the link opens. This is built into Decentraland and can't be skipped.

## Requirements

- A Decentraland SDK7 scene, made with Creator Hub or the `@dcl/sdk` CLI
- Your Sandbox game's share link
- A short trailer video in MP4 format (H.264)

## Installation

1. **Copy the code.** Put [`src/arcadeCabinet.ts`](src/arcadeCabinet.ts) in your scene's `src` folder.

2. **Add your trailer.** Create a `videos` folder in your scene's root folder and put your clip in it as `trailer.mp4`:
   ```
   my-scene/
   ├── src/
   │   ├── index.ts
   │   └── arcadeCabinet.ts
   ├── videos/
   │   └── trailer.mp4
   └── scene.json
   ```
   You can also use an `https://` link to an MP4 hosted somewhere else.

3. **Edit the settings** at the top of `arcadeCabinet.ts`:
   ```ts
   const GAME_URL = 'https://www.sandbox.game/'  // your game's share link
   const TRAILER_URL = 'videos/trailer.mp4'      // path or https link to your trailer
   const MARQUEE_TEXT = 'T-REX RAMPAGE'          // title shown on top of the cabinet
   ```

4. **Place the cabinet** in `src/index.ts`:
   ```ts
   import { Vector3 } from '@dcl/sdk/math'
   import { createArcadeCabinet } from './arcadeCabinet'

   export function main() {
     createArcadeCabinet(Vector3.create(8, 0, 8))
   }
   ```
   The second argument rotates the cabinet in degrees around the vertical axis. For example, `createArcadeCabinet(Vector3.create(8, 0, 8), 90)`. See [`examples/index.ts`](examples/index.ts) for a scene with two cabinets.

5. **Preview it.** Run the scene in Creator Hub (or `npm run start`). Walk up to the cabinet, hover over it to see "Play on The Sandbox", click it and accept the prompt.

## Customizing

| What | Where |
| --- | --- |
| Cabinet color | `albedoColor` on the `body` material |
| Neon trim color | `albedoColor` and `emissiveColor` on the `marquee` material |
| Screen brightness | `emissiveIntensity` on the `screen` material |
| Trailer volume | `volume` in `VideoPlayer.create` (0 to 1) |
| Click distance | `maxDistance` in the pointer event options |
| Hover text | `hoverText` in the pointer event options |

`createArcadeCabinet` returns the parent entity, so you can move, scale or animate the whole cabinet afterward.

## Making a trailer

A 10 to 30 second loop of gameplay works best. Record your Sandbox game, then trim and compress it. These tools help:

- [FFmpeg](https://github.com/FFmpeg/FFmpeg) to trim and compress
- [Remotion](https://github.com/remotion-dev/remotion) or [HyperFrames](https://github.com/heygen-com/hyperframes) to add titles and motion graphics with code

Keep the file small so the scene loads quickly. This FFmpeg command makes a 720p H.264 clip without audio:

```bash
ffmpeg -i gameplay.mp4 -t 20 -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 26 -an trailer.mp4
```

Check Decentraland's docs for the current limits on scene file size and video.

## Troubleshooting

- **The screen or text faces backward.** In `arcadeCabinet.ts`, change the three `Quaternion.fromEulerDegrees(0, 180, 0)` values to `(0, 0, 0)`.
- **The screen is black.** Check the video path, and make sure the file is an H.264 MP4. Some browsers block video until the player has interacted with the page, so click in the scene once.
- **Clicking does nothing.** Get within `maxDistance` (8 m by default). If you preview in a browser, check that pop-ups aren't blocked.

## License

[MIT](LICENSE)

## Credits

Created by Icy, with help from Claude.
