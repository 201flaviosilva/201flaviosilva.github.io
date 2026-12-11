import Phaser from "phaser";

import {
  SHOOT_EXPLOSION_QUANTITY,
  getShootExplosionEmitter,
  getShootTrailEmitter,
} from "./Particles";

export class Shoot extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, sprite) {
    super(scene, x, y, sprite);
    scene.physics.add.existing(this);

    this.speed = 400;
    this.setDepth(1);
  }

  spawn(x, y, sprite) {
    // A recycled shoot may carry another sprite: the body must match this texture, like a freshly created one
    this.setTexture(sprite);
    this.setScale(1);
    this.body.setSize(this.frame.realWidth, this.frame.realHeight);
    this.enableBody(true, x, y, true, true);
    this.isDying = false;

    this.initialAnimation = this.scene.tweens.add({
      targets: this,
      ease: "Power4",
      duration: 500,
      scale: { from: 1, to: 0.5 },
      onUpdate: () => this.refreshBody(),
    });

    this.trailEmitter = getShootTrailEmitter(this.scene, sprite);
    this.explosionEmitter = getShootExplosionEmitter(this.scene, sprite);
    this.particlesExplode();

    this.setVelocityX(this.speed);
  }

  particlesExplode() {
    this.explosionEmitter.explode(SHOOT_EXPLOSION_QUANTITY, this.x, this.y);
  }

  preUpdate() {
    if (this.isDying) return;

    this.trailEmitter.emitParticleAt(this.x, this.y, 1);

    if (this.scene.scale.width < this.x) this.kill();
  }

  kill() {
    if (this.isDying) return;
    this.isDying = true;

    if (this.initialAnimation.isPlaying()) this.initialAnimation.stop();

    this.particlesExplode();
    this.disableBody(true, true);
  }
}

export default class ShootGroup extends Phaser.Physics.Arcade.Group {
  constructor(world, scene) {
    super(world, scene, { classType: Shoot, runChildUpdate: true });
  }

  getNewShoot(x = 0, y = 0, sprite = "HTML5") {
    const shoot = this.get(x, y, sprite);
    shoot?.spawn(x, y, sprite);
    return shoot;
  }
}