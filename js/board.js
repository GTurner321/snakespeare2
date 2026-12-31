/* ==========================================================================
   SNAKESPEARE — board.js
   Draws the endless sea grid, the island, the snake and all the effects on a
   single full-screen canvas. The camera glides to keep the snake's head in the
   middle of the free space between the phrase panel and the bottom bar.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const key = (x, y) => x + ',' + y;

  const C = {
    sea: [90, 170, 218], seaHi: [120, 196, 236], seaDeep: [66, 142, 196], seaLine: 'rgba(40, 110, 160, 0.35)',
    sand: '#F3E39A', sandEdge: '#d9c470',
    land: '#61E7A7', landLine: 'rgba(40, 150, 100, 0.35)', start: '#3f9f5c', revealed: '#d3d73a',
    picked: '#bcd23a', wrong: '#f4b6bd', flash: '#eafff4',
    // the traced line: each word a slightly different yellow-green, so finished words stand apart
    words: ['#bcd23a', '#d6d64e', '#a8c84a', '#cfcc3c'],
    letter: '#0b4a3b',
    snake: '#5f8799', snakeEdge: '#23394a', scale: 'rgba(28, 52, 66, 0.42)',
    gold: '#f0c24b'
  };
  // Font Awesome 6 solid glyphs (decorative sea life & seafaring)
  const ICONS = ['\ue4e4', '\uf279', '\uf76c', '\ue545', '\uf5c4', '\uf655', '\uf14e', '\uf773', '\uf714', '\ue4f2', '\uf13d', '\ue445', '\uf72f', '\uf72e', '\uf578'];

  function hash(x, y, s) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 982451653);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  const SEA_FAR = 9;   // squares from the island at which the sea reaches its deepest shade
  /* cut-gem emerald: deep body, bright face, a glint in the corner */
  const JEWELS = {
    emerald: ['#4ff5ae', '#14b86a', '#067a45', '#03542f'],
    bright: ['#b5ffd9', '#46f0a0', '#17bf72', '#0b8a50']
  };
  function jewelFill(ctx, x, y, w, h, kind) {
    const j = JEWELS[kind], gr = ctx.createLinearGradient(x, y, x + w, y + h);
    gr.addColorStop(0, j[0]); gr.addColorStop(0.38, j[1]); gr.addColorStop(0.75, j[2]); gr.addColorStop(1, j[3]);
    return gr;
  }
  function drawFacets(ctx, x, y, w, h, S) {
    const i = S * 0.16;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1;          // the table of the cut stone
    ctx.strokeRect(x + i, y + i, w - 2 * i, h - 2 * i);
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 2); ctx.lineTo(x + i, y + i); ctx.moveTo(x + w - 2, y + 2); ctx.lineTo(x + w - i, y + i);
    ctx.moveTo(x + 2, y + h - 2); ctx.lineTo(x + i, y + h - i); ctx.moveTo(x + w - 2, y + h - 2); ctx.lineTo(x + w - i, y + h - i);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
    const gl = ctx.createRadialGradient(x + w * 0.28, y + h * 0.24, 0, x + w * 0.28, y + h * 0.24, w * 0.32);
    gl.addColorStop(0, 'rgba(255,255,255,0.75)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl; ctx.fillRect(x, y, w, h);                              // glint
    ctx.restore();
  }

  /* each island square gets its own earthy green, fixed by its position */
  const shades = new Map();
  function landShade(x, y) {
    const k = x + ',' + y;
    let c = shades.get(k);
    if (!c) {
      const h = 80 + hash(x, y, 21) * 28, sat = 24 + hash(x, y, 22) * 14, l = 50 + hash(x, y, 23) * 12;
      c = `hsl(${h.toFixed(0)}, ${sat.toFixed(0)}%, ${l.toFixed(0)}%)`;
      shades.set(k, c);
    }
    return c;
  }
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  class Board {
    constructor(canvas) {
      this.c = canvas;
      this.ctx = canvas.getContext('2d');
      this.cam = { x: 0, y: 0 };          // world point (in cells) shown at the focus point
      this.focus = { x: 0.5, y: 0.5 };
      this.zoom = 1;
      this.iconsReady = false;
      if (document.fonts) document.fonts.load('900 24px "Font Awesome 6 Free"').then(() => (this.iconsReady = true)).catch(() => {});
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      this.W = window.innerWidth; this.H = window.innerHeight;
      this.c.width = Math.round(this.W * dpr); this.c.height = Math.round(this.H * dpr);
      this.c.style.width = this.W + 'px'; this.c.style.height = this.H + 'px';
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.base = Math.round(Math.max(40, Math.min(62, Math.min(this.W, this.H) / 10.5)));
      this.S = this.base * this.zoom;
    }

    setZoom(z) { this.zoom = Math.max(Board.MIN_ZOOM, Math.min(Board.MAX_ZOOM, z)); this.S = this.base * this.zoom; }

    /* screen point on which the head should sit */
    setFocus(fx, fy) { this.focus.x = fx; this.focus.y = fy; }

    worldAt(sx, sy) { return { x: (sx - this.focus.x) / this.S + this.cam.x, y: (sy - this.focus.y) / this.S + this.cam.y }; }
    cellAt(sx, sy) { const w = this.worldAt(sx, sy); return { x: Math.floor(w.x), y: Math.floor(w.y) }; }
    // is the square (mostly) on screen? margin in cells
    cellOnScreen(x, y, m = 0) {
      const S = this.S, camX = this.cam.x * S - this.focus.x, camY = this.cam.y * S - this.focus.y;
      const sx = x * S - camX, sy = y * S - camY;
      return sx >= -m * S && sy >= -m * S && sx + S <= this.W + m * S && sy + S <= this.H + m * S;
    }

    /* camera positions are in cell units */
    snapTo(cx, cy) { this.cam.x = cx; this.cam.y = cy; }
    follow(cx, cy, dt) {
      const k = 1 - Math.exp(-dt * 6.5);
      this.cam.x += (cx - this.cam.x) * k;
      this.cam.y += (cy - this.cam.y) * k;
    }
    panBy(dx, dy) { this.cam.x -= dx / this.S; this.cam.y -= dy / this.S; }
    /* zoom about a screen point, keeping the world point under it fixed */
    zoomAt(factor, sx, sy) {
      const w = this.worldAt(sx, sy);
      this.setZoom(this.zoom * factor);
      this.cam.x = w.x - (sx - this.focus.x) / this.S;
      this.cam.y = w.y - (sy - this.focus.y) / this.S;
    }
    /* zoom at which a box of cells fits the given screen area */
    fitZoom(wCells, hCells, availW, availH) {
      return Math.max(Board.MIN_ZOOM, Math.min(1, availW / (wCells * this.base), availH / (hCells * this.base)));
    }

    /* animated head position in cell units */
    headCell(g, now) { const p = this.headPoint(g, now); return { x: p.x / this.S, y: p.y / this.S }; }

    /* animated head position in world px */
    headPoint(g, now) {
      const S = this.S, hk = g.route[g.route.length - 1];
      const h = g.cellXY(hk);
      const to = { x: (h.x + 0.5) * S, y: (h.y + 0.5) * S };
      if (!g.headAnim) return to;
      const t = Math.min(1, (now - g.headAnim.t0) / 0.14);
      if (t >= 1) return to;
      const e = easeOut(t);
      return { x: lerp((g.headAnim.fx + 0.5) * S, to.x, e), y: lerp((g.headAnim.fy + 0.5) * S, to.y, e) };
    }

    /* ======================================================================= */
    draw(g, now) {
      const ctx = this.ctx, S = this.S, W = this.W, H = this.H;
      const camX = Math.round((this.cam.x * S - this.focus.x) * 2) / 2, camY = Math.round((this.cam.y * S - this.focus.y) * 2) / 2;
      const x0 = Math.floor(camX / S) - 1, y0 = Math.floor(camY / S) - 1;
      const x1 = Math.ceil((camX + W) / S) + 1, y1 = Math.ceil((camY + H) / S) + 1;
      const land = g.land;

      ctx.save();
      ctx.translate(-camX, -camY);

      /* ---- sea: every square of the screen is grid ---- */
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          if (land.has(key(x, y))) continue;
          // a touch deeper further from the island (up to a limit), a little random variation, gentle waves
          const d = g.seaDist ? (g.seaDist.get(key(x, y)) ?? SEA_FAR) : 0, deep = Math.min(d, SEA_FAR) / SEA_FAR;
          const jit = (hash(x, y, 31) - 0.5) * 8;
          const br = lerp(C.sea[0], C.seaDeep[0], deep) + jit, bg = lerp(C.sea[1], C.seaDeep[1], deep) + jit, bb = lerp(C.sea[2], C.seaDeep[2], deep) + jit * 0.6;
          const w = (Math.sin(now * 0.9 + x * 0.55 + y * 0.37) + Math.sin(now * 0.6 - x * 0.31 + y * 0.6)) * 0.25 + 0.5;
          const r = lerp(br, C.seaHi[0], w * 0.4), gg = lerp(bg, C.seaHi[1], w * 0.4), b = lerp(bb, C.seaHi[2], w * 0.4);
          ctx.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`;
          ctx.fillRect(x * S, y * S, S + 0.5, S + 0.5);
        }
      }
      ctx.strokeStyle = C.seaLine; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = x0; x <= x1; x++) { ctx.moveTo(x * S + 0.5, y0 * S); ctx.lineTo(x * S + 0.5, (y1 + 1) * S); }
      for (let y = y0; y <= y1; y++) { ctx.moveTo(x0 * S, y * S + 0.5); ctx.lineTo((x1 + 1) * S, y * S + 0.5); }
      ctx.stroke();

      /* ---- decorative sea icons (no function) ---- */
      if (this.iconsReady) {
        ctx.font = `900 ${Math.round(S * 0.42)}px "Font Awesome 6 Free"`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          if (hash(x, y, 7) > 0.07) continue;
          let near = false;
          for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) if (g.everLand.has(key(x + dx, y + dy))) { near = true; break; }
          if (near) continue;
          const icon = ICONS[Math.floor(hash(x, y, 11) * ICONS.length)];
          const bob = Math.sin(now * 1.3 + hash(x, y, 3) * 6.28) * S * 0.05;
          ctx.fillStyle = 'rgba(255,255,255,0.42)';
          ctx.fillText(icon, (x + 0.5) * S, (y + 0.5) * S + bob);
        }
      }

      /* ---- island ---- */
      const routeIdx = g.routeIndex;           // Map key -> index in route
      const wrong = g.wrongRange;              // [a,b] route indices of a wrong word, or null
      const visible = [];
      for (const c of land.values()) {
        if (c.x < x0 || c.x > x1 || c.y < y0 || c.y > y1) continue;
        visible.push(c);
      }
      // sand underlay creates beaches wherever land meets sea
      ctx.fillStyle = C.sand;
      for (const c of visible) ctx.fillRect(c.x * S - 0.5, c.y * S - 0.5, S + 1, S + 1);
      const bd = Math.max(3, S * 0.09);
      for (const c of visible) {
        const n = !land.has(key(c.x, c.y - 1)), e = !land.has(key(c.x + 1, c.y)), s = !land.has(key(c.x, c.y + 1)), w = !land.has(key(c.x - 1, c.y));
        let fill = landShade(c.x, c.y), jewel = null;
        const ri = routeIdx.get(c.key);
        if (c.pathIdx === 0) {                                        // the start square: emerald until the first word is traced,
          const w0 = g.info && g.info.words[0], fw = g.firstWrong ? g.firstWrong() : -1;   // then the first word's colour
          fill = (w0 && g.route.length > w0.end && (fw < 0 || fw > w0.end)) ? C.words[0] : C.start;
        }
        else if (ri !== undefined) fill = (wrong && ri >= wrong[0] && ri <= wrong[1]) ? C.wrong : C.words[(g.wordAt ? g.wordAt[ri] : 0) % C.words.length];
        else if (c.revealed) { fill = (now - (c.revealedAt || 0) < 0.22) ? '#ffffff' : C.revealed; }   // a quick white flash, then yellow
        if (g.won && ri !== undefined) { fill = '#fbe7a1'; jewel = null; }
        if (g.revealPath && c.isPath && ri === undefined) { fill = '#fbe7a1'; jewel = null; }
        // the first-game coach (resting): squares to try glow slowly
        if (g.coachFlash && g.coachFlash.has(c.key) && ri === undefined && (Math.sin(now * Math.PI * 1.3) > -0.2)) fill = C.start;
        // squares the current word can't reach are washed out, so the player sees which are in play
        const faint = g.reach && !g.reach.has(c.key) && ri === undefined && !g.won && !g.revealPath;
        const lx = c.x * S + (w ? bd : 0), ly = c.y * S + (n ? bd : 0);
        const lw = S - (w ? bd : 0) - (e ? bd : 0), lh = S - (n ? bd : 0) - (s ? bd : 0);
        ctx.fillStyle = jewel ? jewelFill(ctx, lx, ly, lw, lh, jewel) : fill;
        roundRectPartial(ctx, lx, ly, lw, lh, S * 0.22, n && w, n && e, s && e, s && w);
        ctx.fill();
        if (faint) { ctx.fillStyle = 'rgba(214, 232, 238, 0.55)'; ctx.fill(); }
        if (jewel) drawFacets(ctx, lx, ly, lw, lh, S);
        if (c.revealed && ri === undefined && !g.won && fill === C.revealed) {    // a white rim makes revealed letters stand out
          const m = S * 0.07;
          ctx.lineWidth = S * 0.07; ctx.strokeStyle = '#ffffff';
          roundRectPartial(ctx, c.x * S + m, c.y * S + m, S - 2 * m, S - 2 * m, S * 0.18, true, true, true, true);
          ctx.stroke();
        }
      }
      // faint tile lines inside the island
      ctx.strokeStyle = C.landLine; ctx.lineWidth = 1;
      ctx.beginPath();
      for (const c of visible) {
        if (land.has(key(c.x + 1, c.y))) { ctx.moveTo((c.x + 1) * S + 0.5, c.y * S + 2); ctx.lineTo((c.x + 1) * S + 0.5, (c.y + 1) * S - 2); }
        if (land.has(key(c.x, c.y + 1))) { ctx.moveTo(c.x * S + 2, (c.y + 1) * S + 0.5); ctx.lineTo((c.x + 1) * S - 2, (c.y + 1) * S + 0.5); }
      }
      ctx.stroke();

      /* ---- sinking squares ---- */
      for (let i = g.sinking.length - 1; i >= 0; i--) {
        const s = g.sinking[i], t = (now - s.t0) / 0.7;
        if (t >= 1.6) { g.sinking.splice(i, 1); continue; }
        const cx = (s.x + 0.5) * S, cy = (s.y + 0.5) * S;
        // the square has already turned to sea (the diagonals); just a ripple as it goes
        const rt = Math.min(1, t / 1.6);
        ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - rt)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, S * (0.2 + rt * 0.6), 0, Math.PI * 2); ctx.stroke();
      }

      /* ---- revealed true path after time runs out ---- */
      if (g.revealPath) {
        ctx.save();
        ctx.strokeStyle = 'rgba(176, 120, 10, 0.85)'; ctx.lineWidth = S * 0.12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.setLineDash([S * 0.18, S * 0.16]); ctx.lineDashOffset = -now * S * 0.6;
        ctx.beginPath();
        g.pathKeys.forEach((k, i) => { const p = g.cellXY(k); const X = (p.x + 0.5) * S, Y = (p.y + 0.5) * S; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke(); ctx.restore();
      }

      /* ---- success rings round newly revealed letters ---- */
      if (g.rings) for (let i = g.rings.length - 1; i >= 0; i--) {
        const r = g.rings[i], t = (now - r.t0) / 1.1;
        if (t >= 1) { g.rings.splice(i, 1); continue; }
        const cx = (r.x + 0.5) * S, cy = (r.y + 0.5) * S;
        for (const [d, w] of [[0, 4], [0.18, 2.5]]) {
          const u = Math.max(0, Math.min(1, (t - d) / (1 - d)));
          if (u <= 0) continue;
          ctx.strokeStyle = `rgba(240, 194, 75, ${0.95 * (1 - u)})`; ctx.lineWidth = w;
          ctx.beginPath(); ctx.arc(cx, cy, S * (0.35 + easeOut(u) * 0.75), 0, Math.PI * 2); ctx.stroke();
        }
      }

      /* ---- a used helper's gold square flies to the letter it lights up (0.45 s) ---- */
      if (g.zips) for (let i = g.zips.length - 1; i >= 0; i--) {
        const z = g.zips[i], t = (now - z.t0) / 0.45;
        if (t >= 1) { g.zips.splice(i, 1); continue; }
        const e = easeOut(t), x = (z.x0 + (z.x1 - z.x0) * e + 0.5) * S, y = (z.y0 + (z.y1 - z.y0) * e + 0.5) * S - Math.sin(Math.PI * t) * S * 0.6;
        const w = S * (0.7 - 0.25 * t);
        ctx.save(); ctx.globalAlpha = 1 - t * 0.3; ctx.fillStyle = C.revealed; ctx.strokeStyle = '#fff'; ctx.lineWidth = S * 0.06;
        roundRect(ctx, x - w / 2, y - w / 2, w, w, S * 0.16); ctx.fill(); ctx.stroke(); ctx.restore();
      }

      /* ---- helper squares surfacing in the sea: fade in, stay, fade out, rocking gently like something afloat ---- */
      if (g.surf && g.surf.length) for (const h of g.surf) {
        const t = g.elapsed - h.t0, [ti, th, to] = g.surfTimes || [2, 2, 2];
        const a = t < ti ? t / ti : t < ti + th ? 1 : Math.max(0, (ti + th + to - t) / to);
        if (a <= 0) continue;
        const cx = (h.x + 0.5) * S, cy = (h.y + 0.5) * S, rise = t < ti ? 0.86 + 0.14 * easeOut(t / ti) : 1;
        // a ring of water round it
        ctx.strokeStyle = `rgba(255,255,255,${0.35 * a})`; ctx.lineWidth = 2;
        const rr = S * (0.5 + 0.03 * Math.sin(g.elapsed * 1.6 + h.seed));
        ctx.beginPath(); ctx.ellipse(cx, cy + S * 0.06, rr, rr * 0.9, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(cx, cy + S * 0.015 * Math.sin(g.elapsed * 1.1 + h.seed));   // a very gentle bob …
        ctx.rotate(0.045 * Math.sin(g.elapsed * 1.2 + h.seed));                    // … and the slightest rock
        ctx.scale(rise, rise);
        const m = S * 0.1, w = S - 2 * m;
        ctx.shadowColor = 'rgba(10, 40, 70, 0.35)'; ctx.shadowBlur = S * 0.12; ctx.shadowOffsetY = S * 0.05;
        ctx.fillStyle = C.revealed; roundRect(ctx, -w / 2, -w / 2, w, w, S * 0.2); ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.lineWidth = S * 0.07; ctx.strokeStyle = '#ffffff';
        roundRect(ctx, -w / 2 + S * 0.05, -w / 2 + S * 0.05, w - S * 0.1, w - S * 0.1, S * 0.16); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(S * 0.5)}px Cinzel, Georgia, serif`;
        ctx.fillText('H', 0, S * 0.03);
        ctx.restore();
      }

      /* ---- hint ring ---- */
      if (g.hint && now < g.hint.until) {
        const p = g.cellXY(g.hint.key), pulse = (Math.sin(now * 8) + 1) / 2;
        ctx.strokeStyle = C.gold; ctx.lineWidth = 3 + pulse * 3;
        roundRect(ctx, p.x * S + 3, p.y * S + 3, S - 6, S - 6, S * 0.2); ctx.stroke();
      }

      /* ---- the snake ---- */
      this.drawSnake(g, now);

      /* ---- letters ---- */
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const fs = Math.round(S * 0.48);
      ctx.font = `700 ${fs}px Cinzel, Georgia, serif`;
      for (const c of visible) {
        const cx = (c.x + 0.5) * S, cy = (c.y + 0.53) * S;
        if (routeIdx.has(c.key) || (c.revealed && !g.won)) {
          ctx.lineWidth = Math.max(3, S * 0.08); ctx.strokeStyle = 'rgba(18,38,50,0.9)'; ctx.lineJoin = 'round';
          ctx.strokeText(c.letter, cx, cy);
          ctx.fillStyle = g.won ? '#fff6cf' : '#ffffff';
          ctx.fillText(c.letter, cx, cy);
        } else {
          const faint = g.reach && !g.reach.has(c.key) && !g.won && !g.revealPath;
          ctx.globalAlpha = faint ? 0.4 : 1;
          ctx.fillStyle = c.pathIdx === 0 ? '#ffffff' : C.letter;
          ctx.fillText(c.letter, cx, cy);
          ctx.globalAlpha = 1;
        }
      }
      /* ---- squares going under: thin sea-blue diagonals draw themselves from bottom left to top right, then the
         diagonals in between draw in the other way, thicker, until the square has become sea ---- */
      const seaCol = `rgb(${C.sea[0]}, ${C.sea[1]}, ${C.sea[2]})`;
      for (const c of visible) {
        if (c.doomAt == null || !c.doomDur) continue;
        const t = Math.max(0, Math.min(1, 1 - (c.doomAt - g.elapsed) / c.doomDur));
        const x = c.x * S, y = c.y * S, N = 5, gap = (2 * S) / N;
        // the "/" line with x' + y' = d inside the square, from its bottom-left end to its top-right end
        const ends = d => d <= S ? [[0, d], [d, 0]] : [[d - S, S], [S, d - S]];
        const seg = (d, from, to, p) => {
          const [A, B] = ends(d), P = from === 'bl' ? A : B, Q = from === 'bl' ? B : A;
          ctx.beginPath(); ctx.moveTo(x + P[0], y + P[1]); ctx.lineTo(x + P[0] + (Q[0] - P[0]) * p, y + P[1] + (Q[1] - P[1]) * p); ctx.stroke();
        };
        ctx.save();
        ctx.beginPath(); ctx.rect(x, y, S, S); ctx.clip();
        ctx.strokeStyle = seaCol; ctx.lineCap = 'round';
        ctx.lineWidth = gap * 0.4;
        for (let k = 0; k < N; k++) {                     // first half: thin lines, bottom left to top right
          const p = Math.max(0, Math.min(1, t * 2.4 - k * 0.12));
          if (p > 0) seg((k + 0.5) * gap, 'bl', 'tr', p);
        }
        ctx.lineWidth = gap * 0.75 + 2;
        for (let k = 0; k <= N; k++) {                    // second half: the gaps fill in, top right to bottom left
          const p = Math.max(0, Math.min(1, (t - 0.5) * 2.6 - (N - k) * 0.08));
          if (p > 0) seg(k * gap, 'tr', 'bl', p);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    /* the snake: a smooth, tapering body with an olive back, dark saddle markings and a soft sheen,
       and a spade-shaped head with amber, slit-pupilled eyes */
    /* Baguettelle: the "snake" is a baguette, golden crust with diagonal scores, rounded at both ends */
    /* the sayings games' pieces, all drawn along the same smoothed path: a baguette (French), a bratwurst with a
       straight line of ketchup and a weaving line of mustard (German), a chorizo with the odd slice (Spanish), and a
       red racing car trailing the Italian flag (Italian) */
    drawBaguette(g, now) {
      const ctx = this.ctx, S = this.S;
      let pts = g.route.map(k => { const p = g.cellXY(k); return { x: (p.x + 0.5) * S, y: (p.y + 0.5) * S }; });
      const head = this.headPoint(g, now);
      pts[pts.length - 1] = head;
      if (g.piece === 'fish' && pts.length > 1 && g.wordAt && g.info) {
        const wi = g.wordAt[Math.min(pts.length - 1, g.wordAt.length - 1)], w = g.info.words[wi];
        const i0 = w ? Math.min(w.start, pts.length - 1) : 0;
        if (i0 > 0) { this.fishChips(g, pts.slice(0, i0 + 1)); pts = pts.slice(i0); }
      }
      if (g.piece === 'pasta') return this.piecePasta(g, now, pts);
      let line = pts.slice();
      if (pts.length === 1) {                        // just the heel: a short loaf, turning while it waits
        const a = g.spinning || g.piece === 'fish' ? now * 2.2 : (g.lastAngle || 0);
        line = [{ x: head.x - Math.cos(a) * S * 0.32, y: head.y - Math.sin(a) * S * 0.32 }, { x: head.x + Math.cos(a) * S * 0.32, y: head.y + Math.sin(a) * S * 0.32 }];
      } else {
        const a = pts[0], b = pts[1];
        let dx = a.x - b.x, dy = a.y - b.y; const l0 = Math.hypot(dx, dy) || 1; dx /= l0; dy /= l0;
        line = [{ x: a.x + dx * S * 0.3, y: a.y + dy * S * 0.3 }, ...pts];
        const p = pts[pts.length - 2]; let ex = head.x - p.x, ey = head.y - p.y; const le = Math.hypot(ex, ey) || 1;
        line.push({ x: head.x + ex / le * S * 0.3, y: head.y + ey / le * S * 0.3 });
        g.lastAngle = Math.atan2(ey, ex);
      }
      const smooth = L => { const o = [L[0]]; for (let i = 0; i < L.length - 1; i++) { const p = L[i], q = L[i + 1]; o.push({ x: p.x * 0.75 + q.x * 0.25, y: p.y * 0.75 + q.y * 0.25 }, { x: p.x * 0.25 + q.x * 0.75, y: p.y * 0.25 + q.y * 0.75 }); } o.push(L[L.length - 1]); return o; };
      if (line.length > 2) line = smooth(smooth(line));
      const sp = Math.max(1.5, S * 0.06), smp = [];
      let carry = 0, dist = 0;
      for (let i = 0; i < line.length - 1; i++) {
        const p = line[i], q = line[i + 1], L = Math.hypot(q.x - p.x, q.y - p.y);
        if (L < 0.01) continue;
        const ux = (q.x - p.x) / L, uy = (q.y - p.y) / L;
        for (let d = carry; d < L; d += sp) smp.push({ x: p.x + ux * d, y: p.y + uy * d, ux, uy, d: dist + d });
        carry = (carry - L) % sp; if (carry < 0) carry += sp;
        dist += L;
      }
      const lastP = line[line.length - 1];
      smp.push({ x: lastP.x, y: lastP.y, ux: smp.length ? smp[smp.length - 1].ux : 1, uy: smp.length ? smp[smp.length - 1].uy : 0, d: dist });
      // even all along, rounding off at both ends
      const rad = s => { const e = Math.min(s.d, dist - s.d) / (S * 0.3), k = Math.min(1, e); return S * (0.1 + 0.15 * Math.sqrt(k)); };
      const disc = (x, y, r) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); };
      const gold = g.won;
      const even = s => { const e = Math.min(1, Math.min(s.d, dist - s.d) / (S * 0.12)); return S * (0.2 + 0.02 * e); };   // sausages: round ends
      if (g.piece === 'bratwurst') return this.pieceWurst(g, now, smp, dist, even, disc);
      if (g.piece === 'chorizo') return this.pieceChorizo(g, now, smp, dist, even, disc);
      if (g.piece === 'car') return this.pieceCar(g, now, smp, dist, rad, disc);
      if (g.piece === 'fish') return this.pieceFish(g, now, smp, dist, even, disc);
      ctx.fillStyle = '#6b3d12'; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s) + S * 0.025)); ctx.fill();
      ctx.fillStyle = gold ? '#e2a64a' : '#c98a3e'; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s))); ctx.fill();
      ctx.fillStyle = gold ? '#f4c977' : '#e0a95c'; ctx.beginPath(); smp.forEach(s => { const r = rad(s); disc(s.x + s.uy * r * 0.2, s.y - s.ux * r * 0.2, r * 0.62); }); ctx.fill();
      // the baker's slashes: pale, opened cuts across the top at a slant
      for (let next = S * 0.32, k = 0; k < smp.length; k++) {
        const s = smp[k];
        if (s.d < next || dist - s.d < S * 0.22) continue;
        next = s.d + S * 0.42;
        const r = rad(s), ang = Math.atan2(s.uy, s.ux) + 0.55;
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(ang);
        ctx.fillStyle = '#f6dfaa'; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.95, r * 0.24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(120, 70, 20, 0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 0.95, r * 0.24, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        ctx.restore();
      }
      // a dusting of flour
      ctx.fillStyle = 'rgba(255, 250, 235, 0.55)';
      for (let k = 0; k < smp.length; k += 3) {
        const s = smp[k], r = rad(s), h = Math.sin(k * 12.9898) * 43758.5453, f = h - Math.floor(h);
        ctx.beginPath(); ctx.arc(s.x - s.uy * r * (f - 0.5) * 1.2, s.y + s.ux * r * (f - 0.5) * 1.2, Math.max(0.8, S * 0.012), 0, Math.PI * 2); ctx.fill();
      }
    }

    // a sausage body in three tones (edge, base, highlight)
    sausage(smp, rad, disc, edge, base, hi) {
      const ctx = this.ctx, S = this.S;
      ctx.fillStyle = edge; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s) + S * 0.025)); ctx.fill();
      ctx.fillStyle = base; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s))); ctx.fill();
      ctx.fillStyle = hi; ctx.beginPath(); smp.forEach(s => { const r = rad(s); disc(s.x + s.uy * r * 0.25, s.y - s.ux * r * 0.25, r * 0.5); }); ctx.fill();
    }
    // a line along the body, offset across it by off(s, r) (in pixels)
    strokeAlong(smp, rad, off, color, w, from = 0, to = Infinity, cap = 'round') {
      const ctx = this.ctx;
      ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.beginPath();
      let started = false;
      smp.forEach(s => {
        if (s.d < from || s.d > to) return;
        const o = off(s, rad(s)), x = s.x - s.uy * o, y = s.y + s.ux * o;
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    // German: a grilled bratwurst, ketchup in a straight line, mustard weaving back and forth like a sine curve
    pieceWurst(g, now, smp, dist, rad, disc) {
      const S = this.S, gold = g.won, ctx = this.ctx;
      this.sausage(smp, rad, disc, '#5a2a10', gold ? '#cf8240' : '#b5652e', gold ? '#e8a868' : '#d08a50');
      // grill marks
      ctx.strokeStyle = 'rgba(70, 30, 8, 0.5)'; ctx.lineWidth = Math.max(1, S * 0.03);
      for (let next = S * 0.3, k = 0; k < smp.length; k++) {
        const s = smp[k]; if (s.d < next || dist - s.d < S * 0.2) continue; next = s.d + S * 0.5;
        const r = rad(s) * 0.8, a = Math.atan2(s.uy, s.ux) + 1.1;
        ctx.beginPath(); ctx.moveTo(s.x - Math.cos(a) * r, s.y - Math.sin(a) * r); ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); ctx.stroke();
      }
      const a = S * 0.18, b = dist - S * 0.18;
      this.strokeAlong(smp, rad, () => 0, '#c8261e', Math.max(2, S * 0.07), a, b);                                // ketchup: straight
      this.strokeAlong(smp, rad, (s, r) => Math.sin(s.d / (S * 0.34) * Math.PI) * r * 0.55, '#ecc12e', Math.max(2, S * 0.055), a, b);   // mustard: a wave
    }
    // Spanish: a chorizo, deep red with flecks of fat, and now and then a slice cut from it lying on top
    pieceChorizo(g, now, smp, dist, rad, disc) {
      const S = this.S, gold = g.won, ctx = this.ctx;
      // where it's cut: every so often along the straights (never near the ends)
      const straight = k => { const a = smp[Math.max(0, k - 6)], b = smp[Math.min(smp.length - 1, k + 6)], c = smp[k]; return a.ux * b.ux + a.uy * b.uy > 0.995 && a.ux * c.ux + a.uy * c.uy > 0.995; };
      const cuts = [];
      for (let next = S * 0.45, k = 0; k < smp.length; k++) {
        const sm = smp[k]; if (sm.d < next || dist - sm.d < S * 0.45) continue;
        if (!straight(k)) { next = sm.d + S * 0.05; continue; }
        cuts.push(sm); next = sm.d + S * 0.62;
      }
      // the body in pieces, with a little gap (sea showing) at each cut
      const gap = S * 0.06, pieces = [[]];
      smp.forEach(sm => { if (cuts.some(c => Math.abs(c.d - sm.d) < gap)) { if (pieces[pieces.length - 1].length) pieces.push([]); } else pieces[pieces.length - 1].push(sm); });
      const fleck = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.8, r), 0, Math.PI * 2); ctx.fill(); };
      pieces.filter(pc => pc.length).forEach(pc => {
        this.sausage(pc, rad, disc, '#4a0d06', gold ? '#b8402a' : '#8e2414', gold ? '#d0623e' : '#ad3a22');
        ctx.fillStyle = 'rgba(255, 228, 214, 0.75)';
        pc.forEach((sm, k) => {
          if (k % 2) return;
          const r = rad(sm), h = Math.sin(sm.d * 7.8233) * 43758.5453, f = h - Math.floor(h), h2 = Math.sin(sm.d * 1.29898) * 1000, f2 = h2 - Math.floor(h2);
          if (f < 0.45) return;
          fleck(sm.x - sm.uy * r * (f2 - 0.5) * 1.3, sm.y + sm.ux * r * (f2 - 0.5) * 1.3, S * 0.02);
        });
      });
      // beside each cut, a round slice lies flat: dark rim, red face marbled with fat
      cuts.forEach((c, i) => {
        const r = rad(c), side = i % 2 ? 1 : -1, nx = -c.uy * side, ny = c.ux * side;
        const x = c.x + nx * r * 2.05, y = c.y + ny * r * 2.05, rr = r * 0.92;
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(c.uy, c.ux) + 0.4 * side);
        ctx.fillStyle = 'rgba(20, 30, 40, 0.25)'; ctx.beginPath(); ctx.ellipse(S * 0.02, S * 0.03, rr * 1.05, rr * 0.92, 0, 0, Math.PI * 2); ctx.fill();   // its shadow
        ctx.fillStyle = '#4a0d06'; ctx.beginPath(); ctx.ellipse(0, 0, rr * 1.05, rr * 0.92, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = gold ? '#cf5a3c' : '#b8361f'; ctx.beginPath(); ctx.ellipse(0, 0, rr * 0.9, rr * 0.78, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 226, 205, 0.85)';
        [[-0.4, -0.2, 0.13], [0.3, 0.25, 0.11], [0.1, -0.45, 0.09], [-0.15, 0.4, 0.1], [0.5, -0.1, 0.08], [-0.55, 0.15, 0.07]].forEach(([fx, fy, fr]) => fleck(fx * rr, fy * rr * 0.85, fr * rr));
        ctx.restore();
      });
    }
    // English: a piece of battered fish at the head, golden batter all along, and chips laid beside the straights
    // the words already done: a scattering of chips along their squares
    fishChips(g, pts) {
      const S = this.S, ctx = this.ctx, gold = g.won;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
        [0.3, 0.75].forEach((f, j) => {
          const side = (i + j) % 2 ? 1 : -1, h = Math.sin((i * 2 + j) * 12.9898) * 43758.5453, r = h - Math.floor(h);
          const x = a.x + (b.x - a.x) * f - uy * side * S * (0.08 + 0.12 * r), y = a.y + (b.y - a.y) * f + ux * side * S * (0.08 + 0.12 * r);
          ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(uy, ux) + (r - 0.5) * 1.6);
          const cl = S * 0.32, cw = S * 0.085;
          ctx.fillStyle = 'rgba(20, 30, 40, 0.18)'; roundRect(ctx, -cl / 2 + 1.5, -cw / 2 + 2, cl, cw, cw * 0.4); ctx.fill();
          ctx.fillStyle = '#9a6a20'; roundRect(ctx, -cl / 2 - 1, -cw / 2 - 1, cl + 2, cw + 2, cw * 0.4); ctx.fill();
          ctx.fillStyle = gold ? '#ffe08a' : '#f3cf6a'; roundRect(ctx, -cl / 2, -cw / 2, cl, cw, cw * 0.35); ctx.fill();
          ctx.restore();
        });
      }
    }
    // Italian (Linguine): a bowl of pasta with tomato sauce turning on the first square, and one thin strand of linguine
    // wriggling from it along the line; on the straights it curls into loops
    piecePasta(g, now, pts) {
      const S = this.S, ctx = this.ctx, gold = g.won;
      // the strand: sampled along the route, with a wriggle across it and, on the straights, a curl along it too (loops)
      if (pts.length > 1) {
        const out = []; let dist = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], L = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
          const prev = i > 0 ? pts[i - 1] : null, next = pts[i + 2];
          const turnA = prev && Math.abs((a.x - prev.x) * uy - (a.y - prev.y) * ux) > 1, turnB = next && Math.abs((next.x - b.x) * uy - (next.y - b.y) * ux) > 1;
          for (let t = 0; t < L; t += Math.max(1, S * 0.04)) {
            const d = dist + t, f = t / L;
            // how 'straight' this bit is: full curls in the middle of a straight run, calmer near the corners
            const st = Math.min(1, (turnA ? f * 2 : 1), (turnB ? (1 - f) * 2 : 1));
            // a gentle wave near corners; on a long straight the curl outgrows the wave and it loops like a telephone cord
            const ph = d / (S * 0.21) - now * 1.6, amp = S * (0.05 + 0.1 * st), curl = S * 0.33 * st * st;
            const grow = Math.min(1, d / (S * 0.5));          // it leaves the bowl gently
            out.push({ x: a.x + ux * t + (-uy * Math.sin(ph) * amp + ux * Math.cos(ph) * curl) * grow,
                       y: a.y + uy * t + (ux * Math.sin(ph) * amp + uy * Math.cos(ph) * curl) * grow });
          }
          dist += L;
        }
        out.push(pts[pts.length - 1]);
        const stroke = (w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); out.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.stroke(); };
        stroke(S * 0.13, 'rgba(20, 30, 40, 0.18)');
        stroke(S * 0.11, '#b88a2e');
        stroke(S * 0.08, gold ? '#ffe9a8' : '#f4d98a');
        stroke(S * 0.025, 'rgba(255, 255, 240, 0.55)');
        // a few dabs of sauce clinging to it
        ctx.fillStyle = '#c4382a';
        for (let i = 12; i < out.length - 4; i += 23) { const q = out[i]; ctx.beginPath(); ctx.arc(q.x, q.y, S * 0.045, 0, Math.PI * 2); ctx.fill(); }
        // its free end
        const e = out[out.length - 1];
        ctx.fillStyle = gold ? '#ffe9a8' : '#f4d98a'; ctx.strokeStyle = '#b88a2e'; ctx.lineWidth = Math.max(1, S * 0.02);
        ctx.beginPath(); ctx.arc(e.x, e.y, S * 0.065, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // the bowl, on the first square, turning slowly
      const c = g.cellXY(g.route[0]), x = (c.x + 0.5) * S, y = (c.y + 0.5) * S, R = S * 0.44, spin = now * 0.9;
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = 'rgba(20, 30, 40, 0.25)'; ctx.beginPath(); ctx.ellipse(S * 0.03, S * 0.05, R, R * 0.96, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f7f3ea'; ctx.strokeStyle = '#b9b0a0'; ctx.lineWidth = Math.max(1, S * 0.02);
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#6f9ccf'; ctx.lineWidth = Math.max(1, S * 0.025); ctx.beginPath(); ctx.arc(0, 0, R * 0.88, 0, Math.PI * 2); ctx.stroke();   // a blue band round the rim
      ctx.fillStyle = '#e9e1d0'; ctx.beginPath(); ctx.arc(0, 0, R * 0.76, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(spin);
      // a nest of pasta: loops of strands
      for (let k = 0; k < 7; k++) {
        const a0 = k * Math.PI * 2 / 7;
        ctx.strokeStyle = '#b88a2e'; ctx.lineWidth = S * 0.075; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.ellipse(Math.cos(a0) * R * 0.22, Math.sin(a0) * R * 0.22, R * 0.42, R * 0.2, a0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = gold ? '#ffe9a8' : '#f4d98a'; ctx.lineWidth = S * 0.05;
        ctx.beginPath(); ctx.ellipse(Math.cos(a0) * R * 0.22, Math.sin(a0) * R * 0.22, R * 0.42, R * 0.2, a0, 0, Math.PI * 2); ctx.stroke();
      }
      // tomato sauce on top, and a basil leaf
      ctx.fillStyle = '#c4382a'; ctx.beginPath();
      for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2, r = R * (0.3 + 0.05 * Math.sin(a * 5)); k ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255, 190, 170, 0.5)'; ctx.beginPath(); ctx.arc(-R * 0.1, -R * 0.1, R * 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3f8f4a'; ctx.beginPath(); ctx.ellipse(R * 0.12, R * 0.02, R * 0.16, R * 0.08, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    pieceFish(g, now, smp, dist, rad, disc) {
      const S = this.S, gold = g.won, ctx = this.ctx;
      this.sausage(smp, rad, disc, '#8a5418', gold ? '#f0c060' : '#e0a947', gold ? '#fbe39a' : '#f2cd7c');
      // crispy bumps in the batter
      ctx.fillStyle = 'rgba(176, 110, 30, 0.45)';
      smp.forEach((sm, k) => {
        if (k % 2) return;
        const r = rad(sm), h = Math.sin(sm.d * 5.731) * 43758.5453, f = h - Math.floor(h), h2 = Math.sin(sm.d * 2.113) * 1000, f2 = h2 - Math.floor(h2);
        if (f < 0.4) return;
        ctx.beginPath(); ctx.arc(sm.x - sm.uy * r * (f2 - 0.5) * 1.4, sm.y + sm.ux * r * (f2 - 0.5) * 1.4, Math.max(0.8, S * 0.025), 0, Math.PI * 2); ctx.fill();
      });
      // chips: little golden sticks lying beside the straights
      const straight = k => { const a = smp[Math.max(0, k - 6)], b = smp[Math.min(smp.length - 1, k + 6)], c = smp[k]; return a.ux * b.ux + a.uy * b.uy > 0.995 && a.ux * c.ux + a.uy * c.uy > 0.995; };
      let n = 0;
      for (let next = S * 0.5, k = 0; k < smp.length; k++) {
        const c = smp[k]; if (c.d < next || dist - c.d < S * 0.9) continue;
        if (!straight(k)) { next = c.d + S * 0.05; continue; }
        next = c.d + S * 0.4; n++;
        const r = rad(c), side = n % 2 ? 1 : -1, x = c.x - c.uy * side * r * 1.9, y = c.y + c.ux * side * r * 1.9;
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(c.uy, c.ux) + 0.5 * side + Math.sin(n * 3.1) * 0.3);
        const cl = S * 0.34, cw = S * 0.09;
        ctx.fillStyle = '#9a6a20'; roundRect(ctx, -cl / 2 - 1, -cw / 2 - 1, cl + 2, cw + 2, cw * 0.4); ctx.fill();
        ctx.fillStyle = gold ? '#ffe08a' : '#f3cf6a'; roundRect(ctx, -cl / 2, -cw / 2, cl, cw, cw * 0.35); ctx.fill();
        ctx.restore();
      }
      // the fish's head at the front (pointing the way it last went) and its tail at the start
      const hd = smp[smp.length - 1], ang = Math.atan2(hd.uy, hd.ux);
      const tl = smp[0], ta = smp.length > 1 ? Math.atan2(smp[1].uy, smp[1].ux) : ang;
      ctx.save(); ctx.translate(tl.x, tl.y); ctx.rotate(ta);
      ctx.fillStyle = '#8a5418'; ctx.beginPath(); ctx.moveTo(S * 0.05, 0); ctx.lineTo(-S * 0.3, -S * 0.24); ctx.quadraticCurveTo(-S * 0.2, 0, -S * 0.3, S * 0.24); ctx.closePath(); ctx.fill();
      ctx.fillStyle = gold ? '#f0c060' : '#e0a947'; ctx.beginPath(); ctx.moveTo(S * 0.02, 0); ctx.lineTo(-S * 0.26, -S * 0.19); ctx.quadraticCurveTo(-S * 0.17, 0, -S * 0.26, S * 0.19); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.translate(hd.x, hd.y); ctx.rotate(ang);
      ctx.fillStyle = '#8a5418'; ctx.beginPath(); ctx.ellipse(S * 0.05, 0, S * 0.27, S * 0.23, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = gold ? '#f6cf72' : '#e8b553'; ctx.beginPath(); ctx.ellipse(S * 0.05, 0, S * 0.245, S * 0.205, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(S * 0.14, -S * 0.08, S * 0.06, 0, Math.PI * 2); ctx.fill();   // an eye
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(S * 0.155, -S * 0.08, S * 0.032, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8a5418'; ctx.lineWidth = Math.max(1, S * 0.025); ctx.beginPath(); ctx.arc(S * 0.22, S * 0.05, S * 0.06, 0.2, 1.4); ctx.stroke();   // a smile
      ctx.restore();
    }
    // Italian: the Italian flag streaming along the route, a red racing car at its head
    pieceCar(g, now, smp, dist, rad, disc) {
      const S = this.S, ctx = this.ctx, w = S * 0.14, wave = (s, base) => base + Math.sin(s.d / (S * 0.9) - now * 1.5) * S * 0.025 * Math.min(1, s.d / S);
      const start = S * 0.12, end = dist - S * 0.95;                       // the flag stops at the car's tail
      if (smp.length > 2 && end > start) {
        this.strokeAlong(smp, rad, s => wave(s, 0), 'rgba(30, 40, 30, 0.28)', w * 3 + S * 0.035, start, end, 'butt');   // a soft edge
        this.strokeAlong(smp, rad, s => wave(s, -w), '#6fa47c', w, start, end, 'butt');
        this.strokeAlong(smp, rad, s => wave(s, 0), '#f2eee2', w, start, end, 'butt');
        this.strokeAlong(smp, rad, s => wave(s, w), '#c96f69', w, start, end, 'butt');
      }
      // the car, pointing the way it last went
      const hd = smp[smp.length - 1], ang = g.spinning ? now * 2.2 : (g.lastAngle || Math.atan2(hd.uy, hd.ux));
      const L = S * 1.0, W = S * 0.46;                       // a little behind the head square, so its letter shows
      ctx.save(); ctx.translate(hd.x - Math.cos(ang) * S * 0.42, hd.y - Math.sin(ang) * S * 0.42); ctx.rotate(ang);
      ctx.fillStyle = '#1a1a1a';                                               // wheels
      [[-L * 0.3, -W * 0.62], [-L * 0.3, W * 0.62], [L * 0.24, -W * 0.58], [L * 0.24, W * 0.58]].forEach(([x, y]) => { ctx.beginPath(); ctx.ellipse(x, y, L * 0.1, W * 0.17, 0, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = g.won ? '#e84a3a' : '#cc1f1a';
      ctx.beginPath(); ctx.moveTo(-L * 0.46, -W * 0.38); ctx.lineTo(L * 0.18, -W * 0.3); ctx.lineTo(L * 0.5, -W * 0.08); ctx.lineTo(L * 0.5, W * 0.08); ctx.lineTo(L * 0.18, W * 0.3); ctx.lineTo(-L * 0.46, W * 0.38); ctx.closePath(); ctx.fill();
      ctx.fillRect(L * 0.42, -W * 0.5, L * 0.08, W);                         // front wing
      ctx.fillRect(-L * 0.52, -W * 0.55, L * 0.09, W * 1.1);                 // rear wing
      ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.ellipse(-L * 0.06, 0, L * 0.12, W * 0.17, 0, 0, Math.PI * 2); ctx.fill();   // cockpit
      ctx.fillStyle = '#f6dc86'; ctx.beginPath(); ctx.arc(-L * 0.06, 0, W * 0.09, 0, Math.PI * 2); ctx.fill();   // helmet
      ctx.fillStyle = '#ffffff'; ctx.fillRect(L * 0.14, -W * 0.06, L * 0.22, W * 0.12);   // a white stripe on the nose
      ctx.restore();
    }

    drawSnake(g, now) {
      if (g.french) return this.drawBaguette(g, now);
      const ctx = this.ctx, S = this.S;
      const pts = g.route.map(k => { const p = g.cellXY(k); return { x: (p.x + 0.5) * S, y: (p.y + 0.5) * S }; });
      const head = this.headPoint(g, now);
      pts[pts.length - 1] = head;
      const gold = g.won, shimmer = Math.sin(now * 4) * 6;
      const P = gold
        ? { edge: '#6b4a10', base: `hsl(${44 + shimmer}, 68%, 52%)`, back: `hsl(${46 + shimmer}, 75%, 64%)`, mark: 'rgba(120, 78, 12, 0.55)', head: `hsl(${44 + shimmer}, 66%, 48%)` }
        : { edge: '#22200e', base: '#6f6c2f', back: '#8d8a43', mark: '#3a3216', head: '#5f5d27' };

      if (pts.length > 1) {
        // tail tip beyond the start square, pointing away from the first move
        const a = pts[0], b = pts[1];
        let dx = a.x - b.x, dy = a.y - b.y; const l0 = Math.hypot(dx, dy) || 1; dx /= l0; dy /= l0;
        let line = [{ x: a.x + dx * S * 0.42, y: a.y + dy * S * 0.42 }, ...pts];
        // round the corners (Chaikin), keeping both ends
        const smooth = L => { const o = [L[0]]; for (let i = 0; i < L.length - 1; i++) { const p = L[i], q = L[i + 1]; o.push({ x: p.x * 0.75 + q.x * 0.25, y: p.y * 0.75 + q.y * 0.25 }, { x: p.x * 0.25 + q.x * 0.75, y: p.y * 0.25 + q.y * 0.75 }); } o.push(L[L.length - 1]); return o; };
        if (line.length > 2) line = smooth(smooth(line));
        // walk along it at small, even steps
        const sp = Math.max(1.5, S * 0.06), smp = [];
        let carry = 0, dist = 0;
        for (let i = 0; i < line.length - 1; i++) {
          const p = line[i], q = line[i + 1], L = Math.hypot(q.x - p.x, q.y - p.y);
          if (L < 0.01) continue;
          const ux = (q.x - p.x) / L, uy = (q.y - p.y) / L;
          for (let d = carry; d < L; d += sp) smp.push({ x: p.x + ux * d, y: p.y + uy * d, ux, uy, d: dist + d });
          carry = (carry - L) % sp; if (carry < 0) carry += sp;
          dist += L;
        }
        smp.push({ x: head.x, y: head.y, ux: smp.length ? smp[smp.length - 1].ux : 1, uy: smp.length ? smp[smp.length - 1].uy : 0, d: dist });
        // thin at the tail, full width a cell and a half along, a little narrower at the neck
        const rad = s => { const t = Math.min(1, s.d / (S * 1.5)), e = t * t * (3 - 2 * t); const neck = Math.max(0, 1 - (dist - s.d) / (S * 0.45)); return S * (0.05 + 0.2 * e) * (1 - 0.12 * neck); };
        const disc = (x, y, r) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); };
        // outline, body, then a paler stripe down the back
        ctx.fillStyle = P.edge; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s) + S * 0.028)); ctx.fill();
        ctx.fillStyle = P.base; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s))); ctx.fill();
        ctx.fillStyle = P.back; ctx.beginPath(); smp.forEach(s => disc(s.x, s.y, rad(s) * 0.42)); ctx.fill();
        // dark saddles across the back, with small spots on the flanks between them
        const gap = S * 0.36;
        for (let k = 0, next = gap * 0.6; k < smp.length; k++) {
          const s = smp[k];
          if (s.d < next || dist - s.d < S * 0.3) continue;
          next += gap;
          const r = rad(s), ang = Math.atan2(s.uy, s.ux);
          ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(ang);
          ctx.fillStyle = P.mark;
          ctx.beginPath(); ctx.ellipse(0, 0, S * 0.07, r * 0.86, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(gap / 2, r * 0.68, S * 0.026, 0, Math.PI * 2); ctx.arc(gap / 2, -r * 0.68, S * 0.026, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        // fine scales: faint crescents
        ctx.strokeStyle = 'rgba(20, 18, 6, 0.16)'; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = 0; k < smp.length; k += 2) {
          const s = smp[k], r = rad(s) * 0.8; if (r < 3) continue;
          const vx = -s.uy, vy = s.ux;
          ctx.moveTo(s.x + vx * r, s.y + vy * r);
          ctx.quadraticCurveTo(s.x + s.ux * r * 0.45, s.y + s.uy * r * 0.45, s.x - vx * r, s.y - vy * r);
        }
        ctx.stroke();
        // a soft sheen along one side makes the body look round
        ctx.fillStyle = gold ? 'rgba(255, 248, 210, 0.22)' : 'rgba(255, 250, 215, 0.13)';
        ctx.beginPath(); smp.forEach(s => { const r = rad(s); disc(s.x + s.uy * r * 0.38, s.y - s.ux * r * 0.38, r * 0.32); }); ctx.fill();
      }

      // head
      let ang;
      if (pts.length > 1) {
        const p = pts[pts.length - 2];
        ang = Math.atan2(head.y - p.y, head.x - p.x);
        if (Math.hypot(head.x - p.x, head.y - p.y) < 2) ang = g.lastAngle || 0;
        g.lastAngle = ang;
      } else {
        ang = g.spinning ? now * 4.2 : (g.lastAngle || 0);
        if (g.spinning) g.lastAngle = ang;
      }
      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(ang);
      // tongue: a quick forked flick every few seconds
      const flick = (now % 3.2) < 0.35;
      if (flick && !g.won) {
        const out = S * (0.5 + 0.16 * Math.sin(((now % 3.2) / 0.35) * Math.PI));
        ctx.strokeStyle = '#a3182a'; ctx.lineWidth = Math.max(1.5, S * 0.03); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(S * 0.36, 0); ctx.lineTo(out, 0);
        ctx.lineTo(out + S * 0.08, -S * 0.05); ctx.moveTo(out, 0); ctx.lineTo(out + S * 0.08, S * 0.05); ctx.stroke();
        ctx.lineCap = 'butt';
      }
      // spade-shaped head: broad behind the eyes, tapering to a rounded snout
      const headPath = () => {
        ctx.beginPath();
        ctx.moveTo(S * 0.42, 0);
        ctx.bezierCurveTo(S * 0.42, -S * 0.13, S * 0.27, -S * 0.3, S * 0.05, -S * 0.31);
        ctx.bezierCurveTo(-S * 0.14, -S * 0.31, -S * 0.27, -S * 0.2, -S * 0.27, 0);
        ctx.bezierCurveTo(-S * 0.27, S * 0.2, -S * 0.14, S * 0.31, S * 0.05, S * 0.31);
        ctx.bezierCurveTo(S * 0.27, S * 0.3, S * 0.42, S * 0.13, S * 0.42, 0);
        ctx.closePath();
      };
      headPath();
      const hg = ctx.createLinearGradient(0, -S * 0.3, 0, S * 0.3);
      hg.addColorStop(0, gold ? P.back : '#7c7a37'); hg.addColorStop(0.5, P.head); hg.addColorStop(1, gold ? P.base : '#4d4b1f');
      ctx.fillStyle = hg; ctx.fill();
      ctx.lineWidth = Math.max(1.5, S * 0.028); ctx.strokeStyle = P.edge; ctx.stroke();
      // head plates and a dark mark behind
      ctx.strokeStyle = 'rgba(25, 22, 8, 0.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(S * 0.3, 0); ctx.lineTo(S * 0.02, 0);
      ctx.moveTo(S * 0.02, 0); ctx.lineTo(-S * 0.12, -S * 0.12); ctx.moveTo(S * 0.02, 0); ctx.lineTo(-S * 0.12, S * 0.12); ctx.stroke();
      ctx.fillStyle = P.mark;
      ctx.beginPath(); ctx.ellipse(-S * 0.17, 0, S * 0.06, S * 0.13, 0, 0, Math.PI * 2); ctx.fill();
      // nostrils
      ctx.fillStyle = '#1a1808';
      ctx.beginPath(); ctx.arc(S * 0.36, -S * 0.065, S * 0.016, 0, Math.PI * 2); ctx.arc(S * 0.36, S * 0.065, S * 0.016, 0, Math.PI * 2); ctx.fill();
      // eyes: amber with a slit pupil, set at the sides
      for (const sgn of [-1, 1]) {
        const ex = S * 0.16, ey = sgn * S * 0.2;
        ctx.fillStyle = '#1a1808'; ctx.beginPath(); ctx.ellipse(ex, ey, S * 0.075, S * 0.062, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d8a128'; ctx.beginPath(); ctx.ellipse(ex, ey, S * 0.06, S * 0.049, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#120f04'; ctx.beginPath(); ctx.ellipse(ex, ey, S * 0.045, S * 0.012, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(ex + S * 0.02, ey - sgn * S * 0.018, S * 0.012, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  // rounded only on the corners that face the sea on both sides
  function roundRectPartial(ctx, x, y, w, h, r, tl, tr, br, bl) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + (tl ? r : 0), y);
    tr ? ctx.arcTo(x + w, y, x + w, y + h, r) : ctx.lineTo(x + w, y);
    br ? ctx.arcTo(x + w, y + h, x, y + h, r) : ctx.lineTo(x + w, y + h);
    bl ? ctx.arcTo(x, y + h, x, y, r) : ctx.lineTo(x, y + h);
    tl ? ctx.arcTo(x, y, x + w, y, r) : ctx.lineTo(x, y);
    ctx.closePath();
  }

  /* distance (in squares) from the island for every sea square nearby, used for the sea's shading */
  Board.seaDistances = function (landKeys) {
    const dist = new Map(); let frontier = [];
    for (const k of landKeys) { dist.set(k, 0); frontier.push(k); }
    for (let d = 1; d <= SEA_FAR; d++) {
      const next = [];
      for (const k of frontier) {
        const [x, y] = k.split(',').map(Number);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const k2 = key(x + dx, y + dy);
          if (!dist.has(k2)) { dist.set(k2, d); next.push(k2); }
        }
      }
      frontier = next;
    }
    return dist;
  };
  Board.landShade = landShade;
  Board.MIN_ZOOM = 0.3;
  Board.MAX_ZOOM = 2.2;
  SS.Board = Board;
})();
