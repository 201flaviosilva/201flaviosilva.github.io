import Phaser from "phaser";

import { SQUARES_FRAMES } from "../Common/Particles";
import { getSharedEmitter } from "../Common/SharedEmitters";

export function generatePlayerParticles(scene, player) {
  // Explosion
  const explosionEmitter1 = scene.add.particles(0, 0, "SquaresParticles", {
    frame: SQUARES_FRAMES,
    quantity: 1,
    frequency: -1,
    scale: { start: 0.5, end: 0 },
    alpha: { start: 0.5, end: 0 },
    speed: { min: 50, max: 150 },
    rotate: { start: 0, end: 360 },
    lifespan: { min: 250, max: 500 },
  });

  const hittedEmitter = scene.add.particles(0, 0, "PlayerShip", {
    follow: player,
    quantity: 64,
    frequency: -1,
    scale: { start: 0.75, end: 0 },
    alpha: { start: 0.75, end: 0 },
    angle: { start: 0, end: 360, steps: 64 },
    rotate: { start: Phaser.Math.Between(-360, 360), end: Phaser.Math.Between(-360, 360) },
    speed: { min: 500, max: 750 },
    lifespan: 500,
  });

  // Move Player Ship
  const moveEmitter1 = scene.add.particles(0, 0, "PlayerShip", {
    follow: player,
    quantity: 1,
    speedX: { min: -500, max: -250 },
    speedY: { min: -250, max: 250 },
    scale: { start: 0.75, end: 0 },
    alpha: { start: 0.5, end: 0 },
    rotate: { start: 0, end: 360 },
    lifespan: { min: 100, max: 500 },
  });

  // Move Sprite Sheet
  const moveEmitterBaseConfig = {
    follow: player,
    moveToX: 0,
    alpha: { start: 0.5, end: 0.25 },
    deathCallback: ({ x, y }) => explosionEmitter1.explode(1, x, y),
  };
  const moveEmitter2A = scene.add.particles(0, 0, "SquaresParticles", {
    ...moveEmitterBaseConfig,
    frame: SQUARES_FRAMES,
    moveToY: {
      min: scene.scale.height / 2 - 150,
      max: scene.scale.height / 2 + 150,
    },
    scale: { start: 0.4, end: 0.25 },
    quantity: 4,
  });
  const moveEmitter2B = scene.add.particles(0, 0, "SquaresParticles", {
    ...moveEmitterBaseConfig,
    frame: [3],
    moveToY: scene.scale.height / 2,
    scale: 0.4,
    quantity: 1,
  });

  return {
    explosionEmitter1,
    hittedEmitter,
    moveEmitter1,
    moveEmitter2A,
    moveEmitter2B,
  };
}

export const SHOOT_EXPLOSION_QUANTITY = 100;

export function getShootTrailEmitter(scene, sprite) {
  return getSharedEmitter(scene, `shootTrail:${sprite}`, sprite, {
    quantity: 1,
    speedX: { min: -500, max: -250 },
    speedY: { min: -250, max: 250 },
    scale: { start: 0.33, end: 0 },
    alpha: { start: 0.5, end: 0 },
    rotate: { start: 0, end: 360 },
    lifespan: { min: 100, max: 500 },
  });
}

export function getShootExplosionEmitter(scene, sprite) {
  return getSharedEmitter(scene, `shootExplosion:${sprite}`, sprite, {
    quantity: SHOOT_EXPLOSION_QUANTITY,
    frequency: -1,
    scale: { start: 0.75, end: 0 },
    alpha: { start: 0.75, end: 0 },
    speed: { min: 50, max: 150 },
    rotate: { start: 0, end: 360 },
    lifespan: { min: 250, max: 750 },
  });
}

export const ENEMY_TRAIL_FREQUENCY = 100;
export const ENEMY_DEATH_QUANTITY = 32;

export function getEnemyTrailEmitter(scene) {
  return getSharedEmitter(scene, "enemyTrail", "Duke", {
    quantity: 1,
    speedX: { min: 500, max: 250 },
    speedY: { min: 250, max: -250 },
    scale: { start: 0.5, end: 0 },
    alpha: { start: 0.5, end: 0 },
    rotate: { start: -90, end: Phaser.Math.Between(-360, 360) },
    lifespan: { min: 100, max: 500 },
  });
}

export function getEnemyDeathEmitter(scene) {
  return getSharedEmitter(scene, "enemyDeath", "Duke", {
    quantity: ENEMY_DEATH_QUANTITY,
    frequency: -1,
    scale: { start: 0.75, end: 0 },
    alpha: { start: 0.75, end: 0 },
    angle: { start: 0, end: 360, steps: ENEMY_DEATH_QUANTITY },
    rotate: { start: -90, end: 270 },
    tint: 0xff0000,
    speed: 200,
    lifespan: 500,
  });
}