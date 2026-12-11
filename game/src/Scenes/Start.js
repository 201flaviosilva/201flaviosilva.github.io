import Phaser from "phaser";
import GlobalConfigs from "../Configs";
import { TextStyle } from "../Theme";

import AnimateTitle from "../Components/AnimatedTitle";
import StarsBackground from "../Components/StarsBackground";
import Tutorial from "../Components/Tutorial";

import Player from "../Objects/Home/Player";

export default class Start extends Phaser.Scene {
  constructor() {
    super({ key: "Start" });
  }

  init() {
    const { android, iOS, iPad, iPhone, windowsPhone } =
      this.sys.game.device.os;
    this.isMobile = android || iOS || iPad || iPhone || windowsPhone;
  }

  create() {
    const { height, middleWidth, middleHeight } = GlobalConfigs.screen;
    this.input.keyboard.removeAllListeners();

    // Background
    new StarsBackground(this);

    // Title
    new AnimateTitle(this, middleWidth, 100, "201flaviosilva");

    if (this.isMobile) {
      this.add
        .text(
          middleWidth,
          height - 40,
          "This game is currently not available on mobile devices.",
          TextStyle.base
        )
        .setOrigin(0.5)
        .setDepth(10);
    }

    const playersGroup = this.physics.add.group({
      classType: Player,
      runChildUpdate: true,
      collideWorldBounds: true,
    });
    this.player = playersGroup.get(middleWidth, middleHeight);

    {
      // Settings
      const settings = this.physics.add
        .image(10, 10, "Settings", 1)
        .setOrigin(0);
      this.physics.add.collider(this.player, settings, () => {
        this.scene.start("Options");
      });
    }

    {
      // Pascal/Lazarus
      const pascal = this.physics.add
        .image(middleWidth - 350, middleHeight - 100, "PascalZim")
        .setScale(2);
      this.physics.add.collider(this.player, pascal, () => {
        this.scene.start("Pascal");
      });
    }

    {
      // Web
      const web = this.physics.add
        .image(middleWidth - 350, middleHeight + 100, "Web")
        .setScale(4);
      this.physics.add.collider(this.player, web, () => {
        this.scene.start("Web");
      });
    }

    {
      // Snake All
      const scale = 3;
      this.snakeAll = this.add
        .tileSprite(middleWidth + 350, middleHeight - 100, 64, 32, "LangsSheet")
        .setScale(scale);
      const t = this.add.zone(
        middleWidth + 350,
        middleHeight - 100,
        64 * scale,
        32 * scale
      );
      this.physics.world.enable(t);
      this.physics.add.collider(this.player, t, () => {
        this.scene.start("SnakeAll");
      });
    }

    {
      // Gaming
      const gaming = this.physics.add
        .image(middleWidth + 350, middleHeight + 100, "Comando")
        .setScale(6);
      this.physics.add.collider(this.player, gaming, () => {
        this.scene.start("Gaming");
      });
    }

    {
      // Tutorial
      new Tutorial(
        this,
        middleWidth - 75,
        height - 120,
        "Start"
      ).setScale(0.5);
    }
  }

  update(time, delta) {
    this.snakeAll.tilePositionX += 0.025 * delta;
  }
}
