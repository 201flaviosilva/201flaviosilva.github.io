import Phaser from "phaser";

const LIFE_TIME = 3000;

export default class Shoot extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y, sprite) {
		super(scene, x, y, sprite);

		this.sprite = sprite;
		this.degreeNum = 0;

		this.lifeTimer = scene.time.delayedCall(LIFE_TIME, () => this.destroy());
		this.once("destroy", () => this.lifeTimer.remove());
	}

	generate(direction) {
		this.setBounce(0.5);
		if (direction) this.setVelocityX(-300);
		else this.setVelocityX(300);
	}

	update() {
		if (this.sprite === "Lazarus") {
			this.degreeNum += 2;
			this.setAngle(this.degreeNum);
		}
	}
}