export default class ResultScene extends Phaser.Scene {
  constructor(){ super("result"); }
  init(data){ this.score = data.score || 0; this.level = data.level || 1; }

  create(){
    const bestKey = `best_${this.level}`;
    const best = Math.max(this.score, +(localStorage.getItem(bestKey) || 0));
    localStorage.setItem(bestKey, best);

    this.add.text(480, 200, `Level ${this.level} Score: ${this.score}`, {
      fontSize: 42, color: "#fff"
    }).setOrigin(0.5);

    this.add.text(480, 260, `Best: ${best}`, { fontSize: 26, color: "#fff" })
      .setOrigin(0.5);

    this.add.text(480, 340, "Back to Menu", {
      fontSize: 28, color: "#fff", backgroundColor: "#2c3350", padding: { x: 12, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true })
      .on("pointerup", () => this.scene.start("menu"));
  }
}
