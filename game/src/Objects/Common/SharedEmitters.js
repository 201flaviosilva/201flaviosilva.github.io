const emittersByScene = new WeakMap();

/**
 * Returns the scene's shared particle emitter registered under `name`, creating it on first use.
 * Entities drive it with `explode(count, x, y)` / `emitParticleAt(x, y, count)` instead of owning
 * a particle system each. The emitter sits at (0, 0), so particle coordinates are world coordinates.
 * The scene's display list destroys the emitter on shutdown; the cache entry goes with it.
 */
export function getSharedEmitter(scene, name, texture, config) {
  let emitters = emittersByScene.get(scene);
  if (!emitters) {
    emitters = new Map();
    emittersByScene.set(scene, emitters);
    scene.events.once("shutdown", () => emittersByScene.delete(scene));
  }

  let emitter = emitters.get(name);
  if (!emitter) {
    emitter = scene.add.particles(0, 0, texture, { ...config, emitting: false });
    emitters.set(name, emitter);
  }
  return emitter;
}