// src/scenes/Level2Scene.js
import { WORDS } from "../data/words.js";
const shuffle = arr => arr.slice().sort(() => Math.random() - 0.5);

export default class Level2Scene extends Phaser.Scene{
  constructor(){ super("l2"); }

  create(){
    this.score = 0;
    this.round = 0;
    this.timeLeft = 60;

    this.add.text(20,20,"Level 2: Drag the picture to the correct word",{fontSize:22,color:"#fff"});
    this.timerText = this.add.text(20,50,`Time: ${this.timeLeft}`,{fontSize:22,color:"#fff"});
    this.scoreText = this.add.text(820,20,`Score: 0`,{fontSize:22,color:"#fff"});

    this.time.addEvent({ delay:1000, loop:true, callback:()=>{
      this.timeLeft--; this.timerText.setText(`Time: ${this.timeLeft}`);
      if(this.timeLeft<=0) this.end();
    }});

    this.startRound();
  }

  startRound(){
    // clear previous round objects (keep HUD lines)
    this.children.list
      .filter(o => ![this.timerText, this.scoreText].includes(o) && !(o.text && o.text.startsWith("Level 2")))
      .forEach(o => o.destroy());

    if(this.round === 3) return this.end();   // 3 rounds × 4

    // pick 4 random words
    this.sample = shuffle(WORDS).slice(0,4);

    // drop zones (right)
    this.dropZones = this.sample.map((w, i) => {
      const y = 140 + i*100;
      const box = this.add.rectangle(720, y, 220, 62, 0x2c3350, 1).setStrokeStyle(2, 0xffffff);
      box.setData("key", w.key);
      box.setInteractive({ dropZone: true });
      this.add.text(720, y, w.word, {fontSize:24,color:"#fff"}).setOrigin(0.5);
      return box;
    });

    // draggable images (left)
    this.draggables = this.sample.map((w, i) => {
      const y = 140 + i*100;
      const img = this.add.image(220, y, w.key).setInteractive({ draggable: true });
      const scale = 160 / img.width; img.setScale(scale);
      img.setData("key", w.key);
      img.setData("start", {x: img.x, y: img.y});
      return img;
    });

    // drag logic
    this.input.on("drag", (p, obj, x, y) => { obj.x = x; obj.y = y; });
    this.input.on("dragend", (p, obj, dropped) => {
      if(!dropped){ const s = obj.getData("start"); obj.x = s.x; obj.y = s.y; }
    });
    this.input.on("drop", (p, obj, zone) => {
      const match = obj.getData("key") === zone.getData("key");
      if(match){
        obj.x = zone.x - 230; obj.y = zone.y; obj.disableInteractive();
        this.tweens.add({ targets: obj, scaleX: obj.scale*1.05, scaleY: obj.scale*1.05, yoyo:true, duration:120 });
        this.score += 5; this.scoreText.setText(`Score: ${this.score}`);
      } else {
        const s = obj.getData("start");
        this.tweens.add({ targets: obj, x:s.x, y:s.y, duration:160, ease:"Quad.easeOut" });
        this.score = Math.max(0, this.score - 2); this.scoreText.setText(`Score: ${this.score}`);
      }
      if(this.draggables.every(d => !d.input || !d.input.enabled)){
        this.round++; this.time.delayedCall(600, () => this.startRound());
      }
    });
  }

  end(){ this.scene.start("result", { score:this.score, level: 2 }); }
}

