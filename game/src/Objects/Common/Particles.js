import Phaser from "phaser";

// "SquaresParticles" is a 32x32 sheet with frames 0-8; frame 9 does not exist (it only logged a missing-frame warning)
export const SQUARES_FRAMES = Phaser.Utils.Array.NumberArray(0, 8);

export function createScoreParticles(scene, x, y) {
  return scene.add.particles(0, 0, "SquaresParticles", {
    frame: SQUARES_FRAMES,
    x,
    y,
    quantity: 64,
    frequency: -1,
    scale: { start: 0.75, end: 0 },
    alpha: { start: 0.75, end: 0 },
    angle: { start: 0, end: 360, steps: 64 },
    rotate: { start: Phaser.Math.Between(-360, 360), end: Phaser.Math.Between(-360, 360) },
    speed: { min: 500, max: 750 },
    lifespan: 1000,
  });
}