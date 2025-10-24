import { WORDS } from "../data/words.js";

export default class BootScene extends Phaser.Scene {
  constructor(){ super("boot"); }
  preload(){
    WORDS.forEach(w => this.load.image(w.key, `assets/${w.img}`));
  }
  create(){ this.scene.start("menu"); }
}
