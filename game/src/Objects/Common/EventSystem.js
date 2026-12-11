import Phaser from "phaser";

export const EVENTS_NAMES = {
	gameOver: "gameOver",
	restartGame: "restartGame",
	increaseScore: "increaseScore",
	updateScore: "updateScore",
};

const EventSystem = new Phaser.Events.EventEmitter();
export default EventSystem;

// Module-level emitters outlive scenes: without this, every restart stacks a handler bound to destroyed objects
export function listenUntilShutdown(scene, emitter, eventName, handler) {
	emitter.on(eventName, handler, scene);
	scene.events.once("shutdown", () => emitter.off(eventName, handler, scene));
}