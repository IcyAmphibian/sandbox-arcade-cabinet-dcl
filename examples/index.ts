// Example src/index.ts for a Decentraland SDK7 scene.
// Places two arcade cabinets side by side.

import { Vector3 } from '@dcl/sdk/math'
import { createArcadeCabinet } from './arcadeCabinet'

export function main() {
  // Cabinet in the middle of a one-parcel scene, screen facing south (-Z)
  createArcadeCabinet(Vector3.create(8, 0, 8))

  // A second cabinet next to it, turned 90 degrees
  createArcadeCabinet(Vector3.create(11, 0, 8), 90)
}
