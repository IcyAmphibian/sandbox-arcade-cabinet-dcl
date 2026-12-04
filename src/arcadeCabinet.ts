// arcadeCabinet.ts
// Arcade cabinet for a Decentraland SDK7 scene:
// - plays a looping trailer video on its screen
// - clicking it opens your Sandbox game in a new browser tab
//
// HOW TO USE
// 1. Put this file in your scene's /src folder.
// 2. Put your trailer at /videos/trailer.mp4 in the scene folder
//    (or set TRAILER_URL to an https link to an .mp4).
// 3. Set GAME_URL to your Sandbox game's share link.
// 4. In src/index.ts:
//      import { createArcadeCabinet } from './arcadeCabinet'
//      export function main() {
//        createArcadeCabinet(Vector3.create(8, 0, 8))
//      }

import {
  engine,
  Entity,
  Transform,
  MeshRenderer,
  MeshCollider,
  Material,
  VideoPlayer,
  TextShape,
  pointerEventsSystem,
  InputAction
} from '@dcl/sdk/ecs'
import { Vector3, Quaternion, Color3, Color4 } from '@dcl/sdk/math'
import { openExternalUrl } from '~system/RestrictedActions'

// ---- EDIT THESE ----
const GAME_URL = 'https://www.sandbox.game/' // replace with your game's share link
const TRAILER_URL = 'videos/trailer.mp4'
const MARQUEE_TEXT = 'T-REX RAMPAGE' // the name shown on top of the cabinet
// --------------------

export function createArcadeCabinet(position: Vector3, rotationY: number = 0): Entity {
  // Parent entity: move or rotate this and everything else follows
  const cabinet = engine.addEntity()
  Transform.create(cabinet, {
    position,
    rotation: Quaternion.fromEulerDegrees(0, rotationY, 0)
  })

  // Cabinet body
  const body = engine.addEntity()
  Transform.create(body, {
    parent: cabinet,
    position: Vector3.create(0, 1, 0),
    scale: Vector3.create(1.2, 2, 0.9)
  })
  MeshRenderer.setBox(body)
  MeshCollider.setBox(body)
  Material.setPbrMaterial(body, {
    albedoColor: Color4.create(0.08, 0.05, 0.15, 1),
    metallic: 0.4,
    roughness: 0.5
  })

  // Glowing trim on top (the marquee box)
  const marquee = engine.addEntity()
  Transform.create(marquee, {
    parent: cabinet,
    position: Vector3.create(0, 2.15, -0.1),
    scale: Vector3.create(1.25, 0.3, 0.7)
  })
  MeshRenderer.setBox(marquee)
  Material.setPbrMaterial(marquee, {
    albedoColor: Color4.create(1, 0.2, 0.6, 1),
    emissiveColor: Color3.create(1, 0.2, 0.6),
    emissiveIntensity: 2
  })

  // Marquee text (front face points toward -Z)
  const title = engine.addEntity()
  Transform.create(title, {
    parent: cabinet,
    position: Vector3.create(0, 2.15, -0.46),
    rotation: Quaternion.fromEulerDegrees(0, 180, 0)
  })
  TextShape.create(title, {
    text: MARQUEE_TEXT,
    fontSize: 2,
    textColor: Color4.White()
  })

  // Video screen
  const screen = engine.addEntity()
  Transform.create(screen, {
    parent: cabinet,
    position: Vector3.create(0, 1.35, -0.46),
    rotation: Quaternion.fromEulerDegrees(0, 180, 0),
    scale: Vector3.create(1.0, 0.5625, 1) // 16:9
  })
  MeshRenderer.setPlane(screen)
  VideoPlayer.create(screen, {
    src: TRAILER_URL,
    playing: true,
    loop: true,
    volume: 0.3
  })
  const videoTexture = Material.Texture.Video({ videoPlayerEntity: screen })
  Material.setPbrMaterial(screen, {
    texture: videoTexture,
    emissiveTexture: videoTexture, // makes the video glow like a real screen
    emissiveColor: Color3.White(),
    emissiveIntensity: 0.6,
    roughness: 1,
    metallic: 0
  })

  // "Click to play" sign under the screen
  const prompt = engine.addEntity()
  Transform.create(prompt, {
    parent: cabinet,
    position: Vector3.create(0, 0.85, -0.46),
    rotation: Quaternion.fromEulerDegrees(0, 180, 0)
  })
  TextShape.create(prompt, {
    text: '▶ CLICK TO PLAY',
    fontSize: 1.2,
    textColor: Color4.create(0.3, 1, 0.9, 1)
  })

  // Click handler: the body and the screen both launch the game
  const launch = () => {
    openExternalUrl({ url: GAME_URL })
  }
  for (const target of [body, screen]) {
    pointerEventsSystem.onPointerDown(
      {
        entity: target,
        opts: {
          button: InputAction.IA_POINTER,
          hoverText: 'Play on The Sandbox',
          maxDistance: 8
        }
      },
      launch
    )
  }

  return cabinet
}
