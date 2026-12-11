import Phaser from "phaser";
import ProgressBar from "../Components/ProgressBar";

const IMAGE_URLS = import.meta.glob(
  [
    "../Assets/Img/**/*.png",
    "!**/PlatformerBundle/Tiles/*.png",
    "!**/PlatformerBundle/Object/SignInfo.png",
    "!**/PlatformerBundle/Object/SpriteSheet/*.png",
  ],
  { eager: true, import: "default" }
);

const SHEET_32 = { frameWidth: 32, frameHeight: 32 };
const LANGUAGES = ["CSS3", "Godot", "HTML5", "JS", "Lazarus", "Pascal", "PascalZim", "Phaser", "React", "SASS", "VisualBasic"];
const objectImage = (key) => ({ key, path: `Sprites/PlatformerBundle/Object/${key}.png` });

const ASSETS = [
  { key: "PlayerIdle", path: "Sprites/Player/Idle/Idle.png", frameConfig: { frameWidth: 38, frameHeight: 44 } },
  { key: "PlayerJump", path: "Sprites/Player/Jump/Jump.png", frameConfig: { frameWidth: 38, frameHeight: 44 } },
  { key: "PlayerWalk", path: "Sprites/Player/Walk/Walk.png", frameConfig: { frameWidth: 38, frameHeight: 46 } },
  { key: "PlayerShip", path: "Sprites/Player/ShootUp/PlayerShip.png" },
  ...LANGUAGES.map((key) => ({ key, path: `Sprites/Languages/${key}/${key}.png` })),
  { key: "LangsSheet", path: "Sprites/Languages/SpriteSheet/Langs.png" },
  { key: "Comando", path: "Sprites/Comando/Comando.png" },
  { key: "Web", path: "Sprites/Web/Web.png" },
  { key: "Duke", path: "Sprites/Enemy/Duke/Duke.png" },
  { key: "DukeLeft", path: "Sprites/Enemy/Duke/DukeLeft.png" },
  { key: "Sprite", path: "Sprites/Sprite.png" },
  { key: "SquaresParticles", path: "Sprites/Particles/Quadrados.png", frameConfig: SHEET_32 },
  ...["Bush1", "Bush2", "Bush3", "Bush4", "Cactus"].map(objectImage),
  { key: "Castle", path: "Sprites/Castle/Castle.png" },
  ...["Crate", "Mushroom1", "Mushroom2", "SignDirection", "Stone", "Tree1", "Tree2", "Tree3"].map(objectImage),
  { key: "BackgroundForest", path: "Sprites/PlatformerBundle/BG/BG.png" },
  { key: "Tiles", path: "Sprites/PlatformerBundle/Tiles/SpriteSheet/Tiles.png", frameConfig: { frameWidth: 128, frameHeight: 128 } },
  { key: "SkyTiles", path: "Sprites/PlatformerBundle/Tiles/SpriteSheet/SkyTiles.png", frameConfig: { frameWidth: 128, frameHeight: 93 } },
  { key: "StarsBackground", path: "UI/Background/StarsBackground.png" },
  { key: "Button", path: "UI/Button/Button.png", frameConfig: { frameWidth: 250, frameHeight: 80 } },
  { key: "Flags", path: "UI/Flags/Flags.png", frameConfig: SHEET_32 },
  { key: "FullScreen", path: "UI/FullScreen/FullScreen.png", frameConfig: SHEET_32 },
  { key: "Sound", path: "UI/Sound/Sound.png", frameConfig: SHEET_32 },
  { key: "Settings", path: "UI/Settings/Settings.png", frameConfig: SHEET_32 },
  { key: "ArrowKey", path: "UI/ArrowKey/ArrowKey.png", frameConfig: { frameWidth: 64, frameHeight: 64 } },
  { key: "SpaceKey", path: "UI/SpaceKey/SpaceKey.png", frameConfig: { frameWidth: 128, frameHeight: 32 } },
];

function imageUrl(path) {
  const url = IMAGE_URLS[`../Assets/Img/${path}`];
  if (!url) throw new Error(`Missing image asset: ${path}`);
  return url;
}

export default class Preload extends Phaser.Scene {
  constructor() {
    super({ key: "Preload" });
  }

  preload() {
    const progressBar = new ProgressBar(this);

    this.importImages();
    this.importSounds();

    this.load.on("progress", (p) => progressBar.updateBar(p));
    this.load.on("fileprogress", (f) => progressBar.fileLoad(f));
    this.load.on("complete", () => {
      progressBar.complete();
    });
  }

  importImages() {
    for (const { key, path, frameConfig } of ASSETS) {
      if (frameConfig) this.load.spritesheet(key, imageUrl(path), { ...frameConfig });
      else this.load.image(key, imageUrl(path));
    }
  }

  importSounds() {}

  // Global animations, created once (Platform Player in the Options and Pascal scenes)
  createAnimations() {
    const playerAnimations = [
      { key: "PlayerIdle", frameRate: 2 },
      { key: "PlayerJump", frameRate: 4 },
      { key: "PlayerWalk", frameRate: 4 },
    ];

    for (const { key, frameRate } of playerAnimations) {
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers(key),
        defaultTextureKey: key,
        frameRate,
        repeat: -1,
      });
    }
  }

  create() {
    this.createAnimations();

    this.scene.start("Start");
    // this.scene.start("Options");
    // this.scene.start("Pascal");
    // this.scene.start("Web");
    // this.scene.start("SnakeAll");
    // this.scene.start("Gaming");
  }
}