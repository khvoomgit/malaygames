// src/scenes/MenuScene.js
export default class MenuScene extends Phaser.Scene {
  constructor(){ super("menu"); }

  create(){
    const cx = this.scale.width / 2;

    this.add.text(cx, 120, "Malay Vocab Game", {
      fontSize: 48, color: "#ffffff", fontFamily: "sans-serif"
    }).setOrigin(0.5);

    // Buttons
    this.makeBtn(cx, 260, "Level 1: Tap the Meaning", () => this.scene.start("l1"));
    this.makeBtn(cx, 320, "Level 2: Drag & Drop",     () => this.scene.start("l2"));

    // Optional: only show Level 3 button if that scene exists
    if (this.scene.get("l3")) {
      this.makeBtn(cx, 380, "Level 3: Spell It", () => this.scene.start("l3"));
    }
  }

  makeBtn(x, y, label, onClick){
    const t = this.add.text(x, y, label, {
      fontSize: 26, color: "#fff",
      backgroundColor: "#2c3350",
      padding: { x: 14, y: 10 }
    })
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true });

    t.on("pointerup", onClick);
  }
}
