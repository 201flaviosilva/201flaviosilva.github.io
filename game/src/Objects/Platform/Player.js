import Phaser from "phaser";
import GlobalConfigs from "../../Configs";

import Shoot from "./Shoot";

// Animations "PlayerIdle", "PlayerJump" and "PlayerWalk" are created once, in the Preload scene
export default class Player extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y) {
		super(scene, x, y, "PlayerIdle");

		this.keys = this.scene.input.keyboard.addKeys(GlobalConfigs.controllers.platform);

		this.playerStatus = {
			velocity: 200,
			jumpForce: 300,
			shootType: null,
			lastShot: 0,
		};

		this.shoots = this.scene.physics.add.group({
			classType: Shoot,
			runChildUpdate: true
		});
	}

	generate() {
		this.play("PlayerJump");
		this.setDepth(10);
	}

	update(time) {
		if (!this.keys) return;
		const keys = this.keys;
		const { velocity, jumpForce, shootType, lastShot: lastShoot } = this.playerStatus;

		if (!lastShoot) this.playerStatus.lastShot = time;

		// Move X
		if (keys.left1.isDown || keys.left2.isDown) {
			this.setVelocityX(-velocity);
			this.setFlipX(true);
			if (this.body.onFloor()) this.play("PlayerWalk", true);
		} else if (keys.right1.isDown || keys.right2.isDown) {
			this.setVelocityX(velocity);
			this.setFlipX(false);
			if (this.body.onFloor()) this.play("PlayerWalk", true);
		} else {
			this.setVelocityX(0);
			if (this.body.onFloor()) this.play("PlayerIdle", true);
		}

		// Move Y
		if ((keys.jump1.isDown || keys.jump2.isDown) && this.body.onFloor()) {
			this.setVelocityY(-jumpForce);
			this.play("PlayerJump", true);
		} else if (keys.down1.isDown || keys.down2.isDown) this.setVelocityY(jumpForce);

		if (keys.shoot.isDown && shootType && lastShoot < time) {
			this.playerStatus.lastShot = time + 250;

			const shoot = this.shoots.get(this.x + this.width / 2, this.y, shootType);
			if (shoot) shoot.generate(this.flipX);
		}
	}
}