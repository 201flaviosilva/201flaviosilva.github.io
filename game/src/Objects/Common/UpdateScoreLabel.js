import Phaser from "phaser";

import { TextStyle } from "../../Theme";
import EventSystem, { EVENTS_NAMES } from "./EventSystem";
import { getSharedEmitter } from "./SharedEmitters";

const SCORE_BURST_QUANTITY = 64;

function getScoreBurstEmitter(scene, spriteKey) {
	return getSharedEmitter(scene, `scoreBurst:${spriteKey}`, spriteKey, {
		quantity: SCORE_BURST_QUANTITY,
		frequency: -1,
		scale: { start: 1, end: 0 },
		alpha: { start: 1, end: 0 },
		angle: { start: 0, end: 360, steps: SCORE_BURST_QUANTITY },
		rotate: { start: Phaser.Math.Between(-360, 360), end: Phaser.Math.Between(-360, 360) },
		speed: { min: 500, max: 750 },
		lifespan: { min: 750, max: 1000 },
	});
}

export default class UpdateScoreLabel extends Phaser.GameObjects.Text {
	constructor(scene, x = 10, y = 10, score = 0, spriteKey = "JS", style = TextStyle.snake.updateScoreLabel) {
		super(scene, x, y, score, style);
		scene.add.existing(this);

		this.score = score;

		this.setDepth(1000);
		this.setOrigin(0.5);
		this.setColor("#ff0");

		getScoreBurstEmitter(scene, spriteKey).explode(SCORE_BURST_QUANTITY, x, y);
	}

	animate({ x, y }) {
		this.scene.tweens.add({
			targets: [this],
			x, y,
			ease: "Linear",
			duration: 1000,
			scale: 2,
			onComplete: () => this.kill(),
		});
	}

	kill() {
		EventSystem.emit(EVENTS_NAMES.updateScore, this.score);
		this.destroy();
	}
}