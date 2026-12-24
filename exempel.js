// Spelen som visas i genomgångarna. Lektionen visar samma kod som körs, så att de aldrig skiljer sig åt.
const EXEMPEL = {
  fanga: {
    balans: { fart: 200, varje: 800, liv: 3 },
    bygg(Phaser, el, BALANS) {
class Bana extends Phaser.Scene {
  create() {
    this.poang = 0;
    this.liv = BALANS.liv;

    this.korg = this.add.rectangle(180, 580, 90, 24, 0xa63424);
    this.physics.add.existing(this.korg, true);
    this.input.on('pointermove', p => {
      this.korg.x = p.x;
      this.korg.body.updateFromGameObject();
    });

    this.saker = this.physics.add.group();
    this.time.addEvent({ delay: BALANS.varje, loop: true, callback: () => this.slapp() });
    this.physics.add.overlap(this.korg, this.saker, (korg, sak) => {
      sak.destroy();
      this.poang++;
    });

    this.text = this.add.text(16, 16, '', { fontSize: 24, color: '#231815' });
  }

  slapp() {
    const sak = this.add.circle(Phaser.Math.Between(30, 330), -20, 14, 0xf7d160);
    this.saker.add(sak);
    sak.body.setVelocityY(BALANS.fart + this.poang * 5);
  }

  update() {
    for (const sak of this.saker.getChildren().slice()) {
      if (sak.y > 660) { sak.destroy(); this.liv--; }
    }
    this.text.setText(`Poäng ${this.poang}  Liv ${this.liv}`);
    if (this.liv <= 0) this.scene.restart();
  }
}
      const spel = new Phaser.Game({
        // Canvas i stället för WebGL: spelet startas om varje gång ett reglage dras. Rullhjulet ska skrolla sidan.
        type: Phaser.CANVAS, input: { mouse: { preventDefaultWheel: false } }, banner: false,
        parent: el, width: 360, height: 640, backgroundColor: '#8ecdd4', scene: Bana,
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_HORIZONTALLY },
        physics: { default: 'arcade' },
      });
      return spel;
    },
  },
};
EXEMPEL.bilkod = `class Bana extends Phaser.Scene {
  create() {
    const hojd = x => 420 - 40 * Math.sin(x / 180);
    for (let x = 0; x < 6000; x += 30) {
      const y1 = hojd(x), y2 = hojd(x + 30);
      this.matter.add.rectangle(x + 15, (y1 + y2) / 2 + 20, 34, 40,
        { isStatic: true, angle: Math.atan2(y2 - y1, 30), friction: 1 });
    }

    const grupp = this.matter.world.nextGroup(true);
    const egna = { collisionFilter: { group: grupp } };
    const kaross = this.add.rectangle(200, 330, 110, 28, 0xa63424);
    this.matter.add.gameObject(kaross, { ...egna, density: 0.002 });

    this.hjul = [-38, 38].map(d => {
      const hjul = this.add.circle(200 + d, 358, 20, 0x231815);
      this.matter.add.gameObject(hjul, { ...egna, shape: 'circle', friction: BALANS.faste });
      this.matter.add.constraint(kaross, hjul, 0, BALANS.fjadring,
        { pointA: { x: d, y: 28 }, damping: 0.1 });
      return hjul;
    });

    this.kaross = kaross;
    this.cameras.main.startFollow(kaross, true, 0.1, 0.1);
  }

  update() {
    if (!this.input.activePointer.isDown) return;
    for (const hjul of this.hjul) hjul.setAngularVelocity(BALANS.motor);
  }
}`;
EXEMPEL.balansbil = `const BALANS = { motor: 0.35, faste: 1.2, fjadring: 0.2 };`;
EXEMPEL.sida = (balans, klass, fysik) => `<!DOCTYPE html>
<html lang="sv">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Mitt spel</title>
<body style="margin:0;background:#8ecdd4">
<script src="https://cdn.jsdelivr.net/npm/phaser@4.3.0/dist/phaser.min.js"></script>
<script>
${balans}

${klass}

new Phaser.Game({
  width: 360, height: 640, backgroundColor: '#8ecdd4', scene: Bana,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: '${fysik}' }
});
</script>
`;
EXEMPEL.fanga.kod = (t => t.slice(t.indexOf('class Bana'), t.indexOf('      const spel')).trimEnd())(EXEMPEL.fanga.bygg.toString());
