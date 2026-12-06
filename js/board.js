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
        if (c.pathIdx === 0) fill = C.start;                          // the start square, always
        else if (ri !== undefined) fill = (wrong && ri >= wrong[0] && ri <= wrong[1]) ? C.wrong : C.picked;
        else if (c.revealed) { fill = (now - (c.revealedAt || 0) < 0.22) ? '#ffffff' : C.revealed; }   // a quick white flash, then yellow
        if (g.won && ri !== undefined) { fill = '#fbe7a1'; jewel = null; }
        if (g.revealPath && c.isPath && ri === undefined) { fill = '#fbe7a1'; jewel = null; }
        // start-of-game: head's neighbours flash to the start green
        if (g.startFlash && g.startFlash.has(c.key)) fill = C.start;
        // doomed squares flash pale before sinking
        if (c.doomAt != null && Math.floor(now * 7) % 2 === 0) { fill = C.flash; jewel = null; }
        const lx = c.x * S + (w ? bd : 0), ly = c.y * S + (n ? bd : 0);
        const lw = S - (w ? bd : 0) - (e ? bd : 0), lh = S - (n ? bd : 0) - (s ? bd : 0);
        ctx.fillStyle = jewel ? jewelFill(ctx, lx, ly, lw, lh, jewel) : fill;
        roundRectPartial(ctx, lx, ly, lw, lh, S * 0.22, n && w, n && e, s && e, s && w);
        ctx.fill();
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
        if (t < 1) {
          const k = 1 - easeOut(t), sz = S * 0.86 * k;
          ctx.globalAlpha = k;
          ctx.fillStyle = landShade(s.x, s.y); roundRect(ctx, cx - sz / 2, cy - sz / 2, sz, sz, sz * 0.22); ctx.fill();
          ctx.fillStyle = C.letter; ctx.font = `700 ${Math.round(S * 0.46 * k)}px Cinzel, Georgia, serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s.letter, cx, cy + S * 0.03);
          ctx.globalAlpha = 1;
        }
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
          ctx.fillStyle = c.pathIdx === 0 ? '#ffffff' : C.letter;
          ctx.fillText(c.letter, cx, cy);
        }
      }
      // X marks the spot: the final square of the line, on the easiest levels
      if (g.xMark && g.pathKeys && !g.won) {
        const end = land.get(g.pathKeys[g.pathKeys.length - 1]);
        if (end) {
          const r = S * 0.19, bx = (end.x + 0.79) * S, by = (end.y + 0.21) * S, a = r * 0.48;
          ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
          ctx.fillStyle = '#111'; ctx.fill();
          ctx.lineWidth = Math.max(1.5, S * 0.025); ctx.strokeStyle = '#ffffff'; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(bx - a, by - a); ctx.lineTo(bx + a, by + a); ctx.moveTo(bx + a, by - a); ctx.lineTo(bx - a, by + a);
          ctx.lineWidth = Math.max(2, S * 0.05); ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
        }
      }
      ctx.restore();
    }

    drawSnake(g, now) {
      const ctx = this.ctx, S = this.S;
      const pts = g.route.map(k => { const p = g.cellXY(k); return { x: (p.x + 0.5) * S, y: (p.y + 0.5) * S }; });
      const head = this.headPoint(g, now);
      pts[pts.length - 1] = head;
      const bodyW = S * 0.5, edgeW = S * 0.6;
      const body = g.won ? `hsl(${42 + Math.sin(now * 4) * 6}, 70%, 58%)` : C.snake;

      if (pts.length > 1) {
        // tail: tapers away from the start square, pointing back from the first move
        const a = pts[0], b = pts[1];
        let dx = a.x - b.x, dy = a.y - b.y; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
        const tip = { x: a.x + dx * S * 0.55, y: a.y + dy * S * 0.55 };
        const nx = -dy, ny = dx;
        const tailPoly = (wid) => {
          ctx.beginPath();
          ctx.moveTo(a.x + nx * wid / 2 - dx, a.y + ny * wid / 2 - dy);
          ctx.quadraticCurveTo(a.x + dx * S * 0.3 + nx * wid * 0.22, a.y + dy * S * 0.3 + ny * wid * 0.22, tip.x, tip.y);
          ctx.quadraticCurveTo(a.x + dx * S * 0.3 - nx * wid * 0.22, a.y + dy * S * 0.3 - ny * wid * 0.22, a.x - nx * wid / 2 - dx, a.y - ny * wid / 2 - dy);
          ctx.closePath();
        };
        ctx.fillStyle = C.snakeEdge; tailPoly(edgeW); ctx.fill();

        // body
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const poly = () => { ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); };
        ctx.strokeStyle = C.snakeEdge; ctx.lineWidth = edgeW; poly(); ctx.stroke();
        ctx.fillStyle = body; tailPoly(bodyW - 2); ctx.fill();
        ctx.strokeStyle = body; ctx.lineWidth = bodyW; poly(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = bodyW * 0.32; poly(); ctx.stroke();

        // scales: little arcs along the body, facing forwards
        ctx.strokeStyle = C.scale; ctx.lineWidth = 1.4;
        const step = S * 0.2;
        let carry = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const p = pts[i], q = pts[i + 1];
          const L = Math.hypot(q.x - p.x, q.y - p.y); if (L < 1) continue;
          const ux = (q.x - p.x) / L, uy = (q.y - p.y) / L, vx = -uy, vy = ux;
          let d = carry;
          for (; d < L; d += step) {
            if (i === pts.length - 2 && d > L - S * 0.35) break;
            const cx = p.x + ux * d, cy = p.y + uy * d, r = bodyW * 0.36;
            ctx.beginPath();
            ctx.moveTo(cx + vx * r - ux * r * 0.5, cy + vy * r - uy * r * 0.5);
            ctx.quadraticCurveTo(cx + ux * r * 0.5, cy + uy * r * 0.5, cx - vx * r - ux * r * 0.5, cy - vy * r - uy * r * 0.5);
            ctx.stroke();
          }
          carry = Math.max(0, d - L);
        }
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
      // tongue flick every few seconds
      const flick = (now % 3.2) < 0.35;
      if (flick && !g.won) {
        const out = S * (0.42 + 0.18 * Math.sin(((now % 3.2) / 0.35) * Math.PI));
        ctx.strokeStyle = '#c62839'; ctx.lineWidth = Math.max(2, S * 0.045); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(S * 0.3, 0); ctx.lineTo(out, 0);
        ctx.lineTo(out + S * 0.08, -S * 0.06); ctx.moveTo(out, 0); ctx.lineTo(out + S * 0.08, S * 0.06); ctx.stroke();
      }
      ctx.fillStyle = C.snakeEdge;
      ctx.beginPath(); ctx.ellipse(S * 0.03, 0, S * 0.42, S * 0.36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = g.won ? `hsl(${42 + Math.sin(now * 4) * 6}, 70%, 62%)` : '#6a93a6';
      ctx.beginPath(); ctx.ellipse(S * 0.03, 0, S * 0.37, S * 0.31, 0, 0, Math.PI * 2); ctx.fill();
      // eyes sit at the front corners so the letter stays readable
      for (const sgn of [-1, 1]) {
        ctx.fillStyle = '#1b2f3d';
        ctx.beginPath(); ctx.ellipse(S * 0.24, sgn * S * 0.2, S * 0.075, S * 0.06, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(S * 0.26, sgn * S * 0.2 - S * 0.02, S * 0.022, 0, Math.PI * 2); ctx.fill();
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
