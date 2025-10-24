import { WORDS } from "../data/words.js";
const shuffle = arr => arr.slice().sort(()=>Math.random()-0.5);

export default class Level3Scene extends Phaser.Scene{
  constructor(){ super("l3"); }

  create(){
    this.items = shuffle(WORDS);
    this.index = 0;
    this.score = 0;
    this.timePerWord = 45;
    this.showWord();
  }

  showWord(){
    if(this.index >= this.items.length) return this.end();
    this.children.removeAll();

    const w = this.items[this.index];
    const target = w.word.toUpperCase();
    this.target = target;
    this.answer = "";

    // HUD
    this.add.text(20,20,"Level 3: Spell the word",{fontSize:22,color:"#fff"});

    // image
    const img = this.add.image(480, 140, w.key);
    const scale = 280 / img.width;
    img.setScale(scale);

    // clue
    this.add.text(480, 250, w.meaning, {fontSize:22,color:"#fff",wordWrap:{width:720, useAdvancedWrap:true}}).setOrigin(0.5);

    // timer
    this.left = this.timePerWord;
    this.timerText = this.add.text(820,20,`Time: ${this.left}`,{fontSize:22,color:"#fff"});
    this.timer = this.time.addEvent({ delay:1000, loop:true, callback:()=>{
      this.left--; this.timerText.setText(`Time: ${this.left}`);
      if(this.left<=0) this.fail();
    }});

    // answer line
    this.ansText = this.add.text(480, 420, "_".repeat(target.length), {fontSize:32,color:"#fff"}).setOrigin(0.5);

    // hint & clear
    this.hints = 0;
    this.makeBtn(720, 420, "Hint", ()=>this.hint());
    this.makeBtn(720, 470, "Clear",()=>this.showWord());

    // letter buttons
    const letters = shuffle(target.split(""));
    const startX = 220, startY = 340, step = 50, perRow = 12;
    letters.forEach((ch, i)=>{
      const x = startX + (i % perRow) * step;
      const y = startY + Math.floor(i / perRow) * step;
      const b = this.add.text(x, y, ch, {
        fontSize: 28, color:"#fff", backgroundColor:"#324", padding:{x:10,y:8}
      }).setInteractive({useHandCursor:true});
      b.on("pointerup", ()=>{ b.disableInteractive().setAlpha(0.4); this.answer += ch; this.updateAnswer(); });
    });
  }

  updateAnswer(){
    this.ansText.setText(this.answer.padEnd(this.target.length, "_"));
    if(this.answer.length === this.target.length){
      if(this.answer === this.target){
        const bonus = this.hints===0?15 : this.hints===1?10 : 5;
        this.score += bonus;
        this.index++; this.showWord();
      } else {
        this.fail();
      }
    }
  }

  hint(){
    if(this.hints >= 2) return;
    const nextChar = this.target[this.hints];
    this.hints++;
    this.answer += nextChar;
    this.updateAnswer();
  }

  fail(){
    this.index++; this.showWord();
  }

  makeBtn(x,y,label,cb){
    this.add.text(x,y,label,{fontSize:22,color:"#fff",backgroundColor:"#2c3350",padding:{x:10,y:6}})
      .setOrigin(0.5).setInteractive({useHandCursor:true}).on("pointerup", cb);
  }

  end(){ this.scene.start("result", { score:this.score, level:3 }); }
}
