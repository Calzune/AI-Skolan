// Två labbar: varför långa samtal kostar, och vad som ger spelkänsla.
// Varje labb är en funktion som får ett element och returnerar en städfunktion.
const LABB = {};

LABB.kontext = (el, U) => {
  const v = Object.assign({ antal: 30, start: 8, per: 3, byt: 8 }, U.kontext);
  const R = [['antal', 'Meddelanden totalt', 6, 60, ''], ['byt', 'Nytt samtal var', 2, 30, ':e'], ['start', 'Text från start (regler, filer)', 1, 40, ' tusen'], ['per', 'Ny text per meddelande', 1, 12, ' tusen']];
  el.innerHTML = `<div class="labb stapel"><p class="slutsats" id="kslut"></p>
    <div class="nyckel"><span><i style="background:var(--serie1)"></i>Ett enda långt samtal</span><span><i style="background:var(--serie2)"></i>Nytt samtal då och då</span></div>
    <div class="diagram"><svg id="ksvg" role="img" aria-label="Hur mycket text Claude läser vid varje meddelande"></svg><div class="tips" hidden></div></div>
    <div class="reglage">${R.map(([id, t, a, b, e]) => `<label>${t}<output id="o-${id}"></output><input type="range" id="r-${id}" min="${a}" max="${b}" value="${v[id]}" data-e="${e}"></label>`).join('')}</div>
    <p class="liten dov">Förenklad räkning av hur mycket text Claude läser, i tokens. Redan läst text återanvänds billigare medan samtalet är varmt, så skillnaden i din gräns är mindre.</p>
    <details><summary>Visa som tabell</summary><div class="scroll"><table id="ktab"></table></div></details></div>`;
  const $ = s => el.querySelector(s), svg = $('#ksvg'), tips = $('.tips');
  const tal = n => Math.round(n).toLocaleString('sv-SE');
  let data = [], geo = null;
  const rakna = () => {
    data = []; let a = v.start, b = v.start;
    for (let i = 1; i <= v.antal; i++) {
      if (i > 1) { a += v.per; b = (i - 1) % v.byt === 0 ? v.start + v.per * .5 : b + v.per; }
      data.push([a, b]);
    }
  };
  const rita = () => {
    const W = svg.clientWidth || 320, H = 250, l = 42, r = 10, t = 14, bo = 34, n = data.length;
    const max = Math.max(...data.flat()), steg = [5, 10, 20, 50, 100, 200, 400].find(s => max / s <= 5) || 400;
    const x = i => l + (W - l - r) * (n > 1 ? i / (n - 1) : 0), y = d => H - bo - (H - bo - t) * d / max;
    const linje = k => data.map((d, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(d[k]).toFixed(1)).join('');
    let g = '';
    for (let s = 0; s <= max; s += steg) g += `<line x1="${l}" x2="${W - r}" y1="${y(s)}" y2="${y(s)}" stroke="var(--linje)" stroke-width="1"/><text x="${l - 7}" y="${y(s) + 4}" text-anchor="end">${s ? s + "k" : 0}</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = g + `<text x="${l}" y="${H - 8}">Första</text><text x="${W - r}" y="${H - 8}" text-anchor="end">Meddelande ${n}</text>
      <path d="${linje(0)}" stroke="var(--serie1)" stroke-width="2.5"/><path d="${linje(1)}" stroke="var(--serie2)" stroke-width="2.5"/><g id="kh"></g>`;
    geo = { W, H, l, r, bo, t, n, x, y };
  };
  const allt = () => {
    rakna(); rita();
    const s = k => data.reduce((a, d) => a + d[k], 0), A = s(0), B = s(1), k = A / B;
    $('#kslut').textContent = k > 1.08 ? `Det långa samtalet läser ${k.toLocaleString('sv-SE', { maximumFractionDigits: 1 })} gånger så mycket text` : 'Här är skillnaden liten. Prova fler meddelanden eller byt oftare.';
    for (const [id, , , , e] of R) $('#o-' + id).textContent = v[id] + e;
    const rader = [...new Set([1, .25, .5, .75, 1].map((f, i) => i ? Math.max(1, Math.round(data.length * f)) : 1))];
    $('#ktab').innerHTML = `<tr><th>Meddelande</th><th>Långt samtal</th><th>Nytt då och då</th></tr>${rader.map(i => `<tr><td>${i}</td><td>${tal(data[i - 1][0] * 1000)}</td><td>${tal(data[i - 1][1] * 1000)}</td></tr>`).join('')}<tr><td><b>Totalt läst</b></td><td><b>${tal(A * 1000)}</b></td><td><b>${tal(B * 1000)}</b></td></tr>`;
  };
  el.addEventListener('input', ev => { const id = ev.target.id?.slice(2); if (id in v) { v[id] = +ev.target.value; U.kontext = v; allt(); } });
  const pek = ev => {
    if (!geo) return; const b = svg.getBoundingClientRect(), i = Math.max(0, Math.min(geo.n - 1, Math.round((ev.clientX - b.left - geo.l) / (geo.W - geo.l - geo.r) * (geo.n - 1)))), X = geo.x(i);
    svg.querySelector('#kh').innerHTML = `<line x1="${X}" x2="${X}" y1="${geo.t}" y2="${geo.H - geo.bo}" stroke="var(--dov)" stroke-width="1"/>` + [0, 1].map(k => `<circle cx="${X}" cy="${geo.y(data[i][k])}" r="5" fill="var(--serie${k + 1})" stroke="var(--yta)" stroke-width="2"/>`).join('');
    tips.hidden = false; tips.innerHTML = `Meddelande ${i + 1}<br>Långt: ${tal(data[i][0] * 1000)}<br>Nytt: ${tal(data[i][1] * 1000)}`;
    tips.style.left = Math.max(0, Math.min(geo.W - tips.offsetWidth, X + (X > geo.W / 2 ? -tips.offsetWidth - 12 : 12))) + 'px';
  };
  const bort = () => { tips.hidden = true; const h = svg.querySelector('#kh'); if (h) h.innerHTML = ''; };
  svg.addEventListener('pointermove', pek); svg.addEventListener('pointerdown', pek); svg.addEventListener('pointerleave', bort);
  const ro = new ResizeObserver(rita); allt(); ro.observe(svg);
  return () => ro.disconnect();
};

LABB.kansla = (el, U) => {
  const KN = [['mjuk', 'Mjuk start och stopp'], ['kram', 'Tryck ihop och sträck ut'], ['damm', 'Damm'], ['skak', 'Skärmskak'], ['coyote', 'Förlåtande hopp'], ['ljud', 'Ljud']];
  const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const pa = Object.assign({ mjuk: 0, kram: 0, damm: 0, skak: 0, coyote: 0, ljud: 0 }, U.kansla);
  el.innerHTML = `<div class="labb stapel"><p class="slutsats">Samma spel, sex knep. Slå på ett i taget.</p>
    <canvas id="scen" aria-label="Ett litet hoppspel som visar spelkänsla"></canvas>
    <div class="styr"><button data-t="v" aria-label="Vänster">Vänster</button><button data-t="h" aria-label="Höger">Höger</button><button data-t="upp">Hoppa</button></div>
    <p id="khand" class="liten" role="status">Spring och hoppa mellan taken. På datorn: piltangenter.</p>
    <div class="valrad">${KN.map(([id, t]) => `<button class="val" data-k="${id}" aria-pressed="${!!pa[id]}">${t}</button>`).join('')}</div>
    <div class="rad"><button class="knapp sma" data-k="alla">Slå på alla</button><button class="knapp sma tom" data-k="inga">Slå av alla</button></div></div>`;
  const c = el.querySelector('#scen'), g = c.getContext('2d'), hand = el.querySelector('#khand');
  const W = 640, H = 320, TAK = [[-40, 250, 210], [230, 215, 130], [420, 180, 100], [580, 235, 120]];
  const p = { x: 60, y: 220, vx: 0, vy: 0, mark: true, sx: 1, sy: 1, luft: 0, tryck: 9, dir: 1 };
  const knappar = { v: 0, h: 0 }; let V = W, korn = [], skak = 0, kor = true, sist = 0, ack = 0, rad = 0, ac = null;
  const ton = (f, tid, typ = 'square', vol = .05) => {
    if (!pa.ljud) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime; f *= .95 + Math.random() * .1;
      o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (typ === 'square' ? 1.7 : .5), t + tid); a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0001, t + tid); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + tid); } catch { /* ljud är inte nödvändigt */ }
  };
  const damma = (n, y) => { if (pa.damm) for (let i = 0; i < n; i++) korn.push({ x: p.x + (Math.random() - .5) * 24, y, vx: (Math.random() - .5) * 130, vy: -Math.random() * 70, l: .45 }); };
  const hoppa = () => {
    if (p.luft > .02 && !p.mark) hand.textContent = 'Räddad! Du hoppade en aning efter kanten, och spelet lät dig göra det.';
    p.vy = -430; p.mark = false; p.luft = 9; p.tryck = 9; if (pa.kram) { p.sx = .72; p.sy = 1.3; } damma(5, p.y); ton(260, .13);
  };
  const steg = dt => {
    const vill = (knappar.h - knappar.v) * 215;
    if (vill) p.dir = Math.sign(vill);
    p.vx = pa.mjuk ? p.vx + (vill - p.vx) * Math.min(1, dt * (vill ? 9 : 13)) : vill;
    p.vy += 1080 * dt; const fy = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
    const var_ = p.mark; p.mark = false;
    for (const [x, y, b] of TAK) if (p.vy >= 0 && fy <= y + .5 && p.y >= y && p.x > x - 9 && p.x < x + b + 9) {
      if (!var_) { const hard = p.vy; if (pa.kram) { p.sx = 1.35; p.sy = .68; } damma(8, y); if (pa.skak && !lugn && hard > 300) skak = Math.min(8, hard / 75); ton(130, .1, 'triangle', .12); }
      p.y = y; p.vy = 0; p.mark = true; p.luft = 0;
    }
    if (!p.mark) p.luft += dt; p.tryck += dt;
    if (p.tryck < (pa.coyote ? .13 : .02) && (p.mark || (pa.coyote && p.luft < .13))) hoppa();
    else if (p.tryck < .02 + dt && !p.mark && p.luft < .13 && p.vy > 0 && !pa.coyote) hand.textContent = 'Där tryckte du precis för sent. Slå på Förlåtande hopp och prova igen.';
    p.sx += (1 - p.sx) * Math.min(1, dt * 12); p.sy += (1 - p.sy) * Math.min(1, dt * 12);
    p.x = Math.max(12, Math.min(W - 12, p.x)); if (p.y > H + 80) { p.x = 60; p.y = 120; p.vy = 0; ton(90, .3, 'sawtooth'); }
    for (const k of korn) { k.x += k.vx * dt; k.y += k.vy * dt; k.vy += 190 * dt; k.l -= dt; } korn = korn.filter(k => k.l > 0);
    skak = Math.max(0, skak - dt * 30);
  };
  const rita = () => {
    const s = c.width / V; g.setTransform(s, 0, 0, s, -s * Math.max(0, Math.min(W - V, p.x - V / 2)), 0);
    g.fillStyle = '#8ecdd4'; g.fillRect(0, 0, W, H); g.fillStyle = '#f7d160'; g.beginPath(); g.arc(540, 62, 26, 0, 7); g.fill();
    g.fillStyle = '#74b8c1'; for (const [x, y, r] of [[90, 330, 130], [330, 350, 170], [590, 330, 120]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.save(); if (skak) g.translate((Math.random() - .5) * skak * 2, (Math.random() - .5) * skak * 2);
    for (const [x, y, b] of TAK) { g.fillStyle = '#a63424'; g.fillRect(x + 6, y, b - 12, H); g.fillStyle = '#231815'; g.fillRect(x, y, b, 11); g.fillStyle = '#fff'; g.fillRect(x + 6, y + 11, 5, H); g.fillRect(x + b - 11, y + 11, 5, H); g.fillStyle = '#ffd95e'; for (let i = x + 26; i < x + b - 34; i += 38) g.fillRect(i, y + 30, 15, 20); }
    g.fillStyle = 'rgba(255,255,255,.85)'; for (const k of korn) { g.globalAlpha = Math.max(0, k.l / .45); g.beginPath(); g.arc(k.x, k.y, 4, 0, 7); g.fill(); } g.globalAlpha = 1;
    g.translate(p.x, p.y); g.scale(p.sx, p.sy); g.fillStyle = '#231815'; g.beginPath(); g.roundRect(-13, -34, 26, 34, 8); g.fill();
    g.fillStyle = '#f7d160'; g.beginPath(); g.roundRect(-15, -39, 30, 12, [9, 9, 2, 2]); g.fill(); g.fillStyle = '#fff'; g.fillRect(p.dir > 0 ? 0 : -9, -23, 4, 7); g.fillRect(p.dir > 0 ? 6 : -3, -23, 4, 7); g.restore();
  };
  const loop = t => { if (!kor) return; ack += Math.min(.1, (t - sist) / 1000 || 0); sist = t; while (ack >= 1 / 120) { steg(1 / 120); ack -= 1 / 120; } rita(); rad = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(() => { c.width = Math.max(320, c.clientWidth * Math.min(2, devicePixelRatio || 1)); V = c.clientWidth < 480 ? 440 : W; c.style.aspectRatio = V / H; c.height = c.width * H / V; rita(); }); ro.observe(c);
  const ner = k => { if (k === 'upp') p.tryck = 0; else knappar[k] = 1; }, upp = k => { if (k !== 'upp') knappar[k] = 0; };
  for (const b of el.querySelectorAll('[data-t]')) { const k = b.dataset.t; b.addEventListener('pointerdown', ev => { ev.preventDefault(); try { b.setPointerCapture(ev.pointerId); } catch { /* äldre webbläsare */ } ner(k); }); for (const h of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(h, () => upp(k)); b.addEventListener('contextmenu', ev => ev.preventDefault()); }
  const TK = { ArrowLeft: 'v', ArrowRight: 'h', ArrowUp: 'upp' };
  const kd = ev => { const k = TK[ev.key]; if (k && !/INPUT|TEXTAREA/.test(ev.target.tagName)) { ev.preventDefault(); if (!ev.repeat) ner(k); } }, ku = ev => { if (TK[ev.key]) upp(TK[ev.key]); };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  el.addEventListener('click', ev => {
    const k = ev.target.closest('[data-k]')?.dataset.k; if (!k) return;
    if (k === 'alla' || k === 'inga') for (const x in pa) pa[x] = k === 'alla' ? 1 : 0; else pa[k] = pa[k] ? 0 : 1;
    U.kansla = pa; for (const b of el.querySelectorAll('.val')) b.setAttribute('aria-pressed', !!pa[b.dataset.k]); if (pa.ljud) ton(330, .1);
  });
  rad = requestAnimationFrame(loop);
  return () => { kor = false; cancelAnimationFrame(rad); ro.disconnect(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); ac?.close?.(); };
};

/* Bil med och utan fysikmotor. Matter laddas först när labbet öppnas. */
LABB.bil = (el, U) => {
  const REG = [['fjader', 'Fjädring', 'mjuk', 'hård', 45], ['kraft', 'Motorstyrka', 'svag', 'stark', 50], ['faste', 'Däckens fäste', 'is', 'gummi', 75], ['tyngd', 'Tyngdkraft', 'månen', 'jorden', 85]];
  const v = Object.assign(Object.fromEntries(REG.map(r => [r[0], r[4]])), { motor: 1 }, U.bil);
  el.innerHTML = `<div class="labb stapel"><p class="slutsats" id="bslut" role="status"></p>
    <div class="valrad"><button class="val" data-m="0">Utan motor</button><button class="val" data-m="1">Med fysikmotor</button></div>
    <canvas id="bscen" aria-label="En bil som kör över kullar"></canvas>
    <div class="styr"><button data-b="-1">Backa</button><button data-b="1">Gasa</button><button data-b="om">Börja om</button></div>
    <div class="reglage">${REG.map(([id, t, a, b]) => `<label for="b-${id}"><span class="isar"><span>${t}</span><span class="dov liten" style="font-weight:400">${a} till ${b}</span></span><input type="range" id="b-${id}" min="0" max="100" value="${v[id]}"></label>`).join('')}</div>
    <p class="liten dov" id="bfakta"></p></div>`;
  const c = el.querySelector('#bscen'), g = c.getContext('2d'), slut = el.querySelector('#bslut'), fakta = el.querySelector('#bfakta');
  const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let kor = true, rad = 0, sist = 0, ack = 0, gas = lugn ? 0 : 1, V = 640, varld = null, tid = 0; const H = 320, SLUT = 5200;
  const mark = x => 235 - 26 * Math.sin(x / 150) - Math.min(1, Math.max(0, x - 200) / 900) * (34 * Math.sin(x / 78 + 1) + 16 * Math.sin(x / 41));
  const enkel = { x: 120, v: 0 };
  const bygg = () => {
    const M = window.Matter; if (!M) return; const { Engine, Bodies, Body, Composite, Constraint } = M;
    const motor = Engine.create({ positionIterations: 10, velocityIterations: 8 }), delar = [];
    for (let x = -200; x < SLUT + 400; x += 26) { const y1 = mark(x), y2 = mark(x + 26), l = Math.hypot(26, y2 - y1); delar.push(Bodies.rectangle(x + 13, (y1 + y2) / 2 + 20, l + 4, 40, { isStatic: true, angle: Math.atan2(y2 - y1, 26), friction: 1 })); }
    const grupp = Body.nextGroup(true), y = mark(120) - 48;
    const kaross = Bodies.rectangle(120, y, 92, 24, { collisionFilter: { group: grupp }, density: .0022, friction: .3 });
    const hjul = [-32, 32].map(d => Bodies.circle(120 + d, y + 24, 16, { collisionFilter: { group: grupp }, density: .0014 }));
    const fjadrar = hjul.map((h, i) => Constraint.create({ bodyA: kaross, pointA: { x: i ? 32 : -32, y: 22 }, bodyB: h, length: 0, stiffness: .2, damping: .12 }));
    Composite.add(motor.world, [...delar, kaross, ...hjul, ...fjadrar]); varld = { M, motor, kaross, hjul, fjadrar };
  };
  const om = () => { enkel.x = 120; enkel.v = 0; varld = null; bygg(); };
  const steg = () => {
    if (!v.motor) { enkel.v = gas * (2 + v.kraft / 14); enkel.x = Math.max(60, enkel.x + enkel.v); if (enkel.x > SLUT) enkel.x = 120; return; }
    if (!varld) return; const { M, motor, kaross, hjul, fjadrar } = varld;
    motor.gravity.y = .17 + v.tyngd / 100 * .9; for (const f of fjadrar) f.stiffness = .04 + (v.fjader / 100) ** 2 * .7;
    const mal = gas * (.12 + v.kraft / 100 * .5), kraft = .004 + v.kraft / 100 * .02;
    for (const h of hjul) { h.friction = .02 + v.faste / 100 * 1.1; h.frictionStatic = h.friction * 1.5; if (gas) { const w = h.angularVelocity, d = mal - w; M.Body.setAngularVelocity(h, w + Math.sign(d) * Math.min(Math.abs(d), kraft)); } }
    M.Engine.update(motor, 1000 / 60);
    const upp = Math.abs(Math.atan2(Math.sin(kaross.angle), Math.cos(kaross.angle))) > 2; tid = upp && kaross.speed < .6 ? tid + 1 : 0;
    if (tid > 70 || kaross.position.x > SLUT || kaross.position.y > 900) { slut.textContent = tid > 70 ? 'Bilen slog runt. Hjälpte lägre motorstyrka eller mjukare fjädring?' : slut.textContent; tid = 0; om(); }
  };
  const rita = () => {
    const s = c.width / V, px = v.motor && varld ? varld.kaross.position.x : enkel.x, kam = Math.max(0, px - V * .35); g.setTransform(s, 0, 0, s, 0, 0);
    g.fillStyle = '#8ecdd4'; g.fillRect(0, 0, V, H); g.fillStyle = '#74b8c1'; for (let i = -1; i < 5; i++) { g.beginPath(); g.arc(i * 260 - (kam * .3) % 260 + 130, 330, 150, 0, 7); g.fill(); }
    g.translate(-kam, 0); g.beginPath(); g.moveTo(kam - 10, H + 5); for (let x = kam - 10; x <= kam + V + 10; x += 8) g.lineTo(x, mark(x)); g.lineTo(kam + V + 10, H + 5); g.fillStyle = '#5b8a45'; g.fill();
    const hjulrita = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#231815'; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.fillStyle = '#ecca92'; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); g.fillStyle = '#231815'; g.fillRect(-1.5, -8, 3, 16); g.restore(); };
    const kross = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#a63424'; g.beginPath(); g.roundRect(-48, -12, 96, 24, 7); g.fill(); g.beginPath(); g.roundRect(-22, -32, 42, 24, 6); g.fill(); g.fillStyle = '#ffd95e'; g.fillRect(-15, -27, 13, 12); g.fillRect(2, -27, 13, 12); g.fillStyle = '#fff'; g.fillRect(38, -6, 9, 6); g.restore(); };
    if (v.motor && varld) { const { kaross: k, hjul } = varld; kross(k.position.x, k.position.y, k.angle); for (const h of hjul) hjulrita(h.position.x, h.position.y, h.angle); }
    else { const x = enkel.x, a = Math.atan2(mark(x + 32) - mark(x - 32), 64), y = (mark(x + 32) + mark(x - 32)) / 2 - 16; kross(x + Math.sin(a) * 22, y - Math.cos(a) * 22, a); for (const d of [-32, 32]) hjulrita(x + d * Math.cos(a), y + d * Math.sin(a), x / 16); }
  };
  const text = () => {
    for (const b of el.querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', +b.dataset.m === (v.motor ? 1 : 0));
    slut.textContent = v.motor ? 'Med motor: tyngd, fjädring, fäste och krockar ingår' : 'Utan motor: bilen är limmad vid marken';
    fakta.textContent = v.motor ? 'Här räknar Matter ut allt. Koden beskriver bara vad bilen består av: en kaross, två hjul och två fjädrar.' : 'Så här blir det när koden bara flyttar bilen i sidled. Bara motorstyrkan gör skillnad. Allt annat i reglagen hade fått skrivas och felsökas för hand.';
    for (const [id] of REG) el.querySelector('#b-' + id).disabled = !v.motor && id !== 'kraft';
  };
  const loop = t => { if (!kor) return; ack += Math.min(.1, (t - sist) / 1000 || 0); sist = t; while (ack >= 1 / 60) { steg(); ack -= 1 / 60; } rita(); rad = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(() => { V = c.clientWidth < 480 ? 440 : 640; c.style.aspectRatio = V / H; c.width = Math.max(320, c.clientWidth * Math.min(2, devicePixelRatio || 1)); c.height = c.width * H / V; rita(); }); ro.observe(c);
  for (const b of el.querySelectorAll('[data-b]')) { const k = b.dataset.b; if (k === 'om') { b.onclick = () => { om(); text(); }; continue; } b.addEventListener('pointerdown', ev => { ev.preventDefault(); try { b.setPointerCapture(ev.pointerId); } catch { /* äldre webbläsare */ } gas = +k; }); for (const h of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(h, () => { gas = 0; }); b.addEventListener('contextmenu', ev => ev.preventDefault()); }
  const kd = ev => { if (/INPUT|TEXTAREA/.test(ev.target.tagName)) return; if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); gas = ev.key === 'ArrowRight' ? 1 : -1; } }, ku = ev => { if (/^Arrow(Left|Right)$/.test(ev.key)) gas = 0; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  el.addEventListener('input', ev => { const id = ev.target.id?.slice(2); if (id in v) { v[id] = +ev.target.value; U.bil = v; } });
  el.addEventListener('click', ev => { const b = ev.target.closest('[data-m]'); if (!b) return; v.motor = +b.dataset.m; U.bil = v; om(); text(); });
  text();
  const klar = () => { if (kor) { om(); text(); } };
  if (window.Matter) klar(); else { const s = document.createElement('script'); s.src = 'vendor/matter.min.js'; s.onload = klar; s.onerror = () => { v.motor = 0; text(); slut.textContent = 'Fysikmotorn gick inte att ladda. Prova igen när du har nät.'; }; document.head.append(s); }
  LABB._bil = () => ({ v, varld, enkel }); rad = requestAnimationFrame(loop);
  return () => { kor = false; cancelAnimationFrame(rad); ro.disconnect(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); };
};

/* Phaser-spelet från genomgången. Samma kod som visas i lektionen. */
LABB.fanga = (el, U) => {
  const REG = [['fart', 'Fart', 80, 520, 10, ''], ['varje', 'Tid mellan sakerna', 200, 1600, 50, ' ms'], ['liv', 'Liv', 1, 9, 1, '']], B = Object.assign({}, EXEMPEL.fanga.balans, U.fanga);
  el.innerHTML = `<div class="labb stapel"><p class="slutsats" id="fslut" role="status">Dra fingret i sidled och fånga det som faller</p><div id="fscen" tabindex="0" aria-label="Fångstspelet"><button class="knapp" id="fstart">Starta spelet</button></div>
    <div class="reglage">${REG.map(([id, t, a, b, s, e]) => `<label for="f-${id}"><span class="isar"><span>${t}</span><output id="fo-${id}">${B[id]}${e}</output></span><input type="range" id="f-${id}" min="${a}" max="${b}" step="${s}" value="${B[id]}"></label>`).join('')}</div>
    <p class="liten dov">Reglagen ändrar bara de tre talen i BALANS. Resten av koden är orörd.</p></div>`;
  const scen = el.querySelector('#fscen'), slut = el.querySelector('#fslut'); let spel = null, borta = false, vantar = 0;
  const kor = () => { if (borta || !window.Phaser) return; spel?.destroy(true); scen.innerHTML = ''; spel = EXEMPEL.fanga.bygg(window.Phaser, scen, B); LABB._spel = spel; };
  el.querySelector('#fstart').onclick = ev => {
    if (window.Phaser) return kor(); ev.target.disabled = true; ev.target.textContent = 'Hämtar motorn'; const s = document.createElement('script'); s.src = 'vendor/phaser.min.js'; s.onload = kor;
    s.onerror = () => { s.remove(); slut.textContent = 'Phaser gick inte att ladda. Prova igen när du har nät.'; ev.target.disabled = false; ev.target.textContent = 'Försök igen'; }; document.head.append(s);
  };
  const andra = ev => { const id = ev.target.id?.slice(2), r = REG.find(r => r[0] === id); if (!r) return; B[id] = +ev.target.value; U.fanga = { ...B }; el.querySelector('#fo-' + id).textContent = B[id] + r[5]; clearTimeout(vantar); if (spel) vantar = setTimeout(kor, 350); };
  el.addEventListener('input', andra);
  const kd = ev => { const s = spel?.scene.scenes[0]; if (!s?.korg || !/^Arrow(Left|Right)$/.test(ev.key)) return; ev.preventDefault(); s.korg.x = Math.max(45, Math.min(315, s.korg.x + (ev.key === 'ArrowRight' ? 28 : -28))); s.korg.body.updateFromGameObject(); }; scen.addEventListener('keydown', kd);
  return () => { borta = true; clearTimeout(vantar); spel?.destroy(true); };
};
