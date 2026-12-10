import Phaser from "phaser";

import GlobalConfigs from "../../Configs";

import { getShootTrailEmitter } from "./Particles";

export class Shoot extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y, sprite) {
		super(scene, x, y, sprite);
		scene.physics.add.existing(this);

		this.speed = -400;
		this.setDepth(1);
	}

	spawn(x, y, sprite) {
		this.setTexture(sprite);
		this.setAngle(sprite === "Phaser" ? -90 : 0);
		this.body.setSize(this.frame.realWidth, this.frame.realHeight);
		this.enableBody(true, x, y, true, true);
		this.type = sprite;
		this.trailEmitter = getShootTrailEmitter(this.scene, sprite);
		this.setVelocityY(this.speed);
	}

	preUpdate() {
		this.trailEmitter.emitParticleAt(this.x, this.y, 1);

		if (0 > this.y) this.kill();
	}

	kill() {
		this.disableBody(true, true);
	}
}

export default class ShootGroup extends Phaser.Physics.Arcade.Group {
	constructor(world, scene) {
		super(world, scene, { classType: Shoot, runChildUpdate: true });

		this.lastIndex = 0;
	}

	getNewShoot(x = 0, y = 0) {
		const sprites = GlobalConfigs.gamingSprites;
		this.lastIndex = (this.lastIndex + 1) % sprites.length;
		const sprite = sprites[this.lastIndex];
		const shoot = this.get(x, y, sprite);
		shoot?.spawn(x, y, sprite);
		return shoot;
	}
}