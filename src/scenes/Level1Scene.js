import { WORDS } from "../data/words.js";

function shuffle(a){ return a.slice().sort(() => Math.random() - 0.5); }

export default class Level1Scene extends Phaser.Scene {
  constructor(){ super("l1"); }

  create() {
    this.score = 0;
    this.qIndex = 0;
    this.questions = shuffle(WORDS); // 10 questions
    this.timeLeft = 60;

    // UI
    this.add.text(20, 20, "Level 1: Tap the Meaning", { fontSize: 22, color: "#fff" });
    this.timerText = this.add.text(20, 50, `Time: ${this.timeLeft}`, { fontSize: 22, color: "#fff" });
    this.scoreText = this.add.text(820, 20, `Score: 0`, { fontSize: 22, color: "#fff" });

    // Countdown
    this.time.addEvent({
      delay: 1000, loop: true,
      callback: () => {
        this.timeLeft--;
        this.timerText.setText(`Time: ${this.timeLeft}`);
        if (this.timeLeft <= 0) this.end();
      }
    });

    this.wordText = this.add.text(480, 150, "", {
      fontSize: 44, color: "#fff", fontStyle: "bold"
    }).setOrigin(0.5);

    // Four answer buttons
    this.choiceBtns = [0,1,2,3].map(i => {
      const btn = this.add.text(480, 250 + i*70, "", {
        fontSize: 24, color: "#fff", backgroundColor: "#324",
        padding: { x: 14, y: 10 }, align: "center", wordWrap: { width: 760 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      btn.on("pointerup", () => this.checkAnswer(btn));
      return btn;
    });

    this.showQuestion();
  }

  showQuestion() {
    if (this.qIndex >= this.questions.length) return this.end();

    const q = this.questions[this.qIndex];
    this.correctMeaning = q.meaning;
    this.wordText.setText(q.word);

    const wrong = shuffle(WORDS.filter(w => w !== q)).slice(0, 3).map(w => w.meaning);
    const options = shuffle([this.correctMeaning, ...wrong]);

    this.choiceBtns.forEach((b, i) => {
      b.setText(options[i]);
      b.setBackgroundColor("#324");
      b.setAlpha(1);
    });
  }

  checkAnswer(btn) {
    const ok = btn.text === this.correctMeaning;
    if (ok) {
      this.score += 10;
      this.scoreText.setText(`Score: ${this.score}`);
      btn.setBackgroundColor("#2e7d32");
    } else {
      btn.setBackgroundColor("#7d2e2e");
    }

    // brief pause then next
    this.time.delayedCall(400, () => {
      this.qIndex++;
      this.showQuestion();
    });
  }

  end() {
    this.scene.start("result", { score: this.score, level: 1 });
  }
}
