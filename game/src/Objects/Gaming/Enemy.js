import Phaser from "phaser";
import GlobalConfigs from "../../Configs";

export class Enemy extends Phaser.Physics.Arcade.Sprite {
	constructor(scene, x, y, sprite) {
		super(scene, x, y, sprite);
	}

	spawn(x, y, sprite) {
		this.setTexture(sprite);
		this.body.setSize(this.frame.realWidth, this.frame.realHeight);
		this.enableBody(true, x, y, true, true);
		this.type = sprite;
	}

	kill() {
		this.disableBody(true, true);
	}
}

export default class EnemyGroup extends Phaser.Physics.Arcade.Group {
	constructor(world, scene) {
		super(world, scene, { classType: Enemy, runChildUpdate: true });

		this.generateAllEnemies();
	}

	generateAllEnemies() {
		for (let i = 0; i < 5; i++) { // Number of lines
			for (let j = 0; j < 20; j++) { // Number os columns
				const sprite = Phaser.Utils.Array.GetRandom(GlobalConfigs.gamingSprites);
				this.getNewEnemy(j * 50 + 100 + i * 2, i * 50 + 20, sprite);
			}
		}

		this.setVelocityX(100);
	}

	getNewEnemy(x = 0, y = 0, sprite = "Sprite") {
		const enemy = this.get(x, y, sprite);
		enemy?.spawn(x, y, sprite);
		return enemy;
	}
}