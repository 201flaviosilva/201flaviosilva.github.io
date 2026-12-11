// console.clear();
import Phaser from "phaser";

// import favicon from "./Assets/Favicon/favicon.png";
import "./style.css";

// Configs/Infos
import { name, homepage, version } from "../package.json";
import GlobalConfigs from "./Configs";
import { Banner } from "./Theme";

// Scenes
import Gaming, { GamingUI } from "./Scenes/GamePlay/Gaming";
import Pascal, { PascalUI } from "./Scenes/GamePlay/Pascal";
import SnakeAll, { SnakeAllUI } from "./Scenes/GamePlay/SnakeAll";
import Web, { WebUI } from "./Scenes/GamePlay/Web";
import Options from "./Scenes/Options";
import Preload from "./Scenes/Preload";
import Start from "./Scenes/Start";

const config = {
  title: name,
  url: homepage,
  version,
  banner: {
    text: Banner.text,
    background: Banner.background,
    hidePhaser: false,
  },
  // Game
  parent: "GameContainer",
  type: Phaser.AUTO,
  width: GlobalConfigs.screen.width,
  height: GlobalConfigs.screen.height,
  backgroundColor: "#757575",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  transparent: false,
  roundPixels: true,
  render: {
    antialias: true,
    antialiasGL: true,
    pixelArt: false,
  },
  physics: {
    default: "arcade",
    arcade: {
      debug: GlobalConfigs.debug,
      gravity: { x: 0, y: 0 },
    },
  },
  scene: [
    Preload,
    Start,
    Options,
    // Game Play
    Pascal,
    PascalUI,
    SnakeAll,
    SnakeAllUI,
    Web,
    WebUI,
    Gaming,
    GamingUI,
  ],
};

const game = new Phaser.Game(config);

// Debug-only hook (?debug=true): lets devtools and the runtime smoke test reach the scenes
if (GlobalConfigs.debug) window.game = game;

// document.getElementById("favicon").setAttribute("href", favicon);
