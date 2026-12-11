import { SQUARES_FRAMES } from "../Common/Particles";
import { getSharedEmitter } from "../Common/SharedEmitters";

export const PLAYER_EXPLOSION_QUANTITY = 50;

export function generatePlayerParticles(scene, player) {
  // Explosion
  const explosionEmitter = scene.add.particles(0, 0, "SquaresParticles", {
    frame: SQUARES_FRAMES,
    quantity: PLAYER_EXPLOSION_QUANTITY,
    frequency: -1,
    scale: { start: 1, end: 0 },
    alpha: { start: 1, end: 0 },
    speed: { min: 50, max: 150 },
    rotate: { start: 0, end: 360 },
    lifespan: 1000,
  });

  // Move Player Ship
  const moveEmitter = scene.add.particles(0, 0, "SquaresParticles", {
    follow: player,
    frame: SQUARES_FRAMES,
    quantity: 1,
    speedX: { min: -100, max: 100 },
    speedY: { min: -20, max: 20 },
    scale: { start: 0.5, end: 0 },
    alpha: { start: 0.5, end: 0 },
    rotate: { min: -360, max: 360 },
    lifespan: { min: 100, max: 500 },
  });

  return { explosionEmitter, moveEmitter };
}

export function getShootTrailEmitter(scene, sprite) {
  return getSharedEmitter(scene, `gamingShootTrail:${sprite}`, sprite, {
    quantity: 1,
    speedX: { min: -100, max: 100 },
    speedY: { min: 100, max: 250 },
    scale: { start: 0.5, end: 0 },
    alpha: { start: 0.5, end: 0 },
    lifespan: { min: 100, max: 500 },
  });
}