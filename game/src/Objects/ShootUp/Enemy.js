import Phaser from "phaser";

import {
  ENEMY_DEATH_QUANTITY,
  ENEMY_TRAIL_FREQUENCY,
  getEnemyDeathEmitter,
  getEnemyTrailEmitter,
} from "./Particles";

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "Duke");

    this.setDepth(1);
    this.setAngle(-90);
    this.setScale(0.75);

    this.trailEmitter = getEnemyTrailEmitter(scene);
    this.deathEmitter = getEnemyDeathEmitter(scene);
  }

  spawn(x, y) {
    this.enableBody(true, x, y, true, true);
    this.isDying = false;
    this.nextTrailAt = 0;

    this.shootTimer = this.scene.time.addEvent({
      delay: Phaser.Math.Between(1000, 10000),
      callback: this.fire,
      callbackScope: this,
      loop: true,
    });

    this.setVelocityX(-Phaser.Math.Between(50, 250));
  }

  fire() {
    const shoot = this.scene.enemiesShootsGroup.getNewShoot(this.x, this.y);
    if (shoot) shoot.setVelocityX(-400);
  }

  kill() {
    if (this.isDying) return;
    this.isDying = true;

    this.shootTimer.remove();
    this.deathEmitter.explode(ENEMY_DEATH_QUANTITY, this.x, this.y);
    this.disableBody(true, true);
  }

  preUpdate(time) {
    if (this.isDying) return;

    if (time >= this.nextTrailAt) {
      this.trailEmitter.emitParticleAt(this.x, this.y, 1);
      this.nextTrailAt = time + ENEMY_TRAIL_FREQUENCY;
    }

    if (-this.width > this.x) this.kill();
  }
}

export default class EnemyGroup extends Phaser.Physics.Arcade.Group {
  constructor(world, scene) {
    super(world, scene, { classType: Enemy, runChildUpdate: true });
  }

  getNewEnemy(x = 0, y = 0) {
    const enemy = this.get(x, y);
    enemy?.spawn(x, y);
    return enemy;
  }
}