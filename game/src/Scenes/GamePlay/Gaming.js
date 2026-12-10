import Phaser from "phaser";
import { createScoreParticles } from "../../Objects/Common/Particles";

import GlobalConfigs from "../../Configs";
import LangManager from "../../Lang/LangManager";

import Button from "../../Components/Button";
import DebugFPS from "../../Components/DebugFPS";
import UpdateScoreLabel from "../../Objects/Common/UpdateScoreLabel";

import { TextStyle } from "../../Theme";

import EventSystem, { EVENTS_NAMES, listenUntilShutdown } from "../../Objects/Common/EventSystem";
import EnemyGroup from "../../Objects/Gaming/Enemy";
import Player from "../../Objects/Gaming/Player";

export default class Gaming extends Phaser.Scene {
  constructor() {
    super({ key: "Gaming" });
  }

  create() {
    const { width, height, middleWidth, middleHeight } = GlobalConfigs.screen;
    // UI
    this.scene.launch("GamingUI");

    // Game
    // Player
    this.playersGroup = this.physics.add.group({
      classType: Player,
      runChildUpdate: true,
      collideWorldBounds: true,
    });

    this.player = this.playersGroup.get(middleWidth, height - 50);

    // Triggers
    const triggers = [
      this.add.zone(0, middleHeight),
      this.add.zone(width, middleHeight),
    ];
    for (const t of triggers) {
      t.setSize(10, height);
      this.physics.world.enable(t);
      t.body.setAllowGravity(false);
      t.body.moves = false;
    }

    this.enemiesGroup = new EnemyGroup(this.physics.world, this);

    // Collisions
    // Enemies vs Zones
    this.physics.add.overlap(
      this.enemiesGroup,
      triggers,
      (t, e) => {
        this.enemiesGroup.setVelocityX(e.body.velocity.x * -1);
        this.enemiesGroup.getChildren().forEach((e) => {
          const marginOnCollision = e.body.velocity.x > 0 ? 1 : -1;
          e.setPosition(e.x + marginOnCollision, e.y + 10);
        });
      },
      null,
      this
    );

    // Enemies vs Player Shoot
    this.physics.add.overlap(
      this.enemiesGroup,
      this.player.shootGroup,
      (enemy, shoot) => {
        if (enemy.type === shoot.type) {
          EventSystem.emit(
            EVENTS_NAMES.increaseScore,
            1,
            { x: enemy.x, y: enemy.y },
            enemy.type
          );
          enemy.kill();
          shoot.kill();
          this.player.marginShoots += 10;

          if (this.enemiesGroup.countActive() === 0)
            this.enemiesGroup.generateAllEnemies();
        }
      },
      null,
      this
    );

    // Player vs Enemies
    this.physics.add.overlap(this.enemiesGroup, this.player, () => {
      EventSystem.emit(EVENTS_NAMES.gameOver);
      this.player.hitted();
      this.physics.pause();
      this.tweens.pauseAll();
    });

    listenUntilShutdown(this, EventSystem, EVENTS_NAMES.restartGame, () => this.scene.restart());
  }
}

export class GamingUI extends Phaser.Scene {
  constructor() {
    super({ key: "GamingUI" });
  }

  init() {
    this.score = 0;
  }

  create() {
    GlobalConfigs.debug && new DebugFPS(this);

    this.scoreLabel = this.add
      .text(this.scale.width / 2, 50, this.score, TextStyle.snake.scoreLabel)
      .setOrigin(0.5);

    this.exitButton = new Button(this, {
      x: this.scale.width - 50,
      y: 50,
      up: 1,
      down: 0,
      over: 1,
      text: LangManager.getText("exit"),
      upCallback: () => {
        this.scene.stop("Gaming");
        this.scene.start("Start");
        this.scene.stop("GamingUI");
      },
    }).setScale(0.25);

    this.restartButton = new Button(this, {
      x: this.scale.width / 2,
      y: this.scale.height / 2,
      up: 1,
      down: 0,
      over: 1,
      text: LangManager.getText("restart"),
      textStyle: TextStyle.base,
      upCallback: () => {
        EventSystem.emit(EVENTS_NAMES.restartGame);
      },
    }).changeVisibility(false);

    this.scoreParticles = createScoreParticles(this, this.scoreLabel.x, this.scoreLabel.y);

    // Events
    listenUntilShutdown(this, EventSystem, EVENTS_NAMES.gameOver, () =>
      this.restartButton.changeVisibility(true)
    );

    listenUntilShutdown(this, EventSystem, EVENTS_NAMES.increaseScore, this.createNewScoreLabel);

    listenUntilShutdown(this, EventSystem, EVENTS_NAMES.updateScore, (score) => {
      this.scoreParticles.explode();
      this.score += score;
      this.scoreLabel.setText(this.score);
    });
  }

  createNewScoreLabel(score, { x, y }, spriteKey) {
    const updateScoreLabel = new UpdateScoreLabel(this, x, y, score, spriteKey);
    updateScoreLabel.animate(this.scoreLabel);
  }
}
