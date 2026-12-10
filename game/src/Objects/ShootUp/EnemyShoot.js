import Phaser from "phaser";
export class EnemyShoot extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y) {
		super(scene, x, y, "Duke");
		scene.physics.add.existing(this);

		this.speed = 400;

		this.setDepth(1);
		this.setAngle(-90);
		this.setScale(0.25);
	}

	spawn(x, y) {
		this.enableBody(true, x, y, true, true);
		this.setVelocityX(-this.speed);
	}

	preUpdate() {
		if (-this.width > this.x) this.kill();
	}

	kill() {
		this.disableBody(true, true);
	}
}

export default class EnemyShootGroup extends Phaser.Physics.Arcade.Group {
	constructor(world, scene) {
		super(world, scene, { classType: EnemyShoot, runChildUpdate: true });
	}

	getNewShoot(x = 0, y = 0) {
		const shoot = this.get(x, y);
		shoot?.spawn(x, y);
		return shoot;
	}
}