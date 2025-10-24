import BootScene from "./scenes/BootScene.js";
import MenuScene from "./scenes/MenuScene.js";
import Level1Scene from "./scenes/Level1Scene.js";
import Level2Scene from "./scenes/Level2Scene.js";
import Level3Scene from "./scenes/Level3Scene.js";
import ResultScene from "./scenes/ResultScene.js";

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  width: 960, height: 540,
  backgroundColor: "#1b1e28",
  scene: [BootScene, MenuScene, Level1Scene, Level2Scene, Level3Scene, ResultScene]
});

