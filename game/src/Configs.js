import { getUrlParameter } from "./utils";

const debugParam = getUrlParameter("debug");

const GlobalConfigs = {
  screen: {
    width: 1280,
    height: 720, // 16:9 // https://calculateaspectratio.com
    get middleWidth() {
      return this.width / 2;
    },
    get middleHeight() {
      return this.height / 2;
    },
  },
  debug: debugParam !== null && debugParam !== "false",
  language: "en",
  snakeTileSize: 32,
  snakeSprites: [
    "CSS3",
    "Godot",
    "HTML5",
    "JS",
    "Lazarus",
    "Pascal",
    "Phaser",
    "React",
    "SASS",
    "VisualBasic",
  ],
  gamingSprites: ["Godot", "Phaser"],
  controllers: {
    start: {
      left1: "LEFT",
      left2: "A",
      right1: "RIGHT",
      right2: "D",
      acceleration1: "UP",
      acceleration2: "W",
      back1: "DOWN",
      back2: "S",
    },
    platform: {
      left1: "LEFT",
      left2: "A",
      right1: "RIGHT",
      right2: "D",
      jump1: "UP",
      jump2: "W",
      down1: "DOWN",
      down2: "S",
      shoot: "SPACE",
    },
    shootUp: {
      // Shoot Right
      shoot: "SPACE",
    },
    snake: {
      left1: "LEFT",
      left2: "A",
      right1: "RIGHT",
      right2: "D",
      up1: "UP",
      up2: "W",
      down1: "DOWN",
      down2: "S",
      boost1: "SHIFT",
      boost2: "SPACE",
    },
    gaming: {
      // Space Invaders
      left1: "LEFT",
      left2: "A",
      right1: "RIGHT",
      right2: "D",
      shoot1: "SPACE",
      shoot2: "UP",
      shoot3: "W",
    },
  },
};


export default GlobalConfigs;
