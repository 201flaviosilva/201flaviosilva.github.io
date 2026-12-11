import Phaser from "phaser";

const LIFE_TIME = 10000;

export default class Power extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y, powerType) {
		super(scene, x, y, powerType);
		scene.add.existing(this);

		this.powerType = powerType;

		this.degreeNum = 0;

		this.lifeTimer = scene.time.delayedCall(LIFE_TIME, () => this.destroy());
		this.once("destroy", () => this.lifeTimer.remove());
	}

	generate() {
		this.setBounceX(1);
		this.setVelocityX(150);
	}

	update() {
		if (this.powerType === "Lazarus") {
			this.degreeNum++;
			this.setAngle(this.degreeNum);
		}
	}
}