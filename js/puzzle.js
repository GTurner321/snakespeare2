/* ==========================================================================
   SNAKESPEARE — puzzle.js
   Builds an island puzzle for a phrase:
     1. a winding path (never touches itself except step to step)
     2. an island of filler letters around it, with deliberate decoys
     3. a solver that guarantees exactly ONE route from the start square
        spells the phrase — and that no wrong route can even spell a whole
        correct word. That makes "is this word right?" identical whether you
        judge it by letters or by squares.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const key = (x, y) => x + ',' + y;
  // English-ish letter frequencies for filler squares
  const FREQ = 'EEEEEEEEEEEETTTTTTTTTAAAAAAAAOOOOOOOIIIIIIINNNNNNNSSSSSSHHHHHHRRRRRRDDDDLLLLCCCUUUMMWWFFGGYYPPBVKJXQZ';
  // French letter frequencies, for Baguettelle's islands
  const FREQ_FR = 'EEEEEEEEEEEEEEEAAAAAAAASSSSSSSSIIIIIIINNNNNNNTTTTTTTRRRRRRRUUUUUULLLLLLOOOOODDDDCCCCPPPMMMVVQQFFBBGGHHJXYZ';
  // roughly how often each letter turns up in German, Spanish and Italian (for the decoy letters)
  const FREQ_DE = 'EEEEEEEEEEEEEEEEENNNNNNNNNNIIIIIIIISSSSSSSRRRRRRRAAAAAATTTTTTDDDDDHHHHHUUUUULLLLCCCGGGMMMOOOBBWWFFKKZZPVJYXQ';
  const FREQ_ES = 'EEEEEEEEEEEEEAAAAAAAAAAAAOOOOOOOOOSSSSSSSRRRRRRNNNNNNIIIIIIDDDDDLLLLLCCCCTTTTUUUUMMMPPPBBGGVYQHFZJXK';
  const FREQ_IT = 'EEEEEEEEEEEAAAAAAAAAAAIIIIIIIIIIOOOOOOOOONNNNNNNLLLLLLRRRRRRTTTTTTSSSSSCCCCCDDDDPPPUUUMMMVVGGHFBZQ';
  let freq = FREQ;                                       // the frequencies in use for the island being built
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function randLetter(exclude) {
    for (let i = 0; i < 40; i++) {
      const c = freq[rnd(freq.length)];
      if (!exclude || !exclude.has(c)) return c;
    }
    const pool = [...ALPHA].filter(c => !exclude || !exclude.has(c));
    return pool[rnd(pool.length)] || 'Z';
  }

  /* ---------- 1. the path ---------- */
  function makePath(n, easy) {
    for (let attempt = 0; attempt < 600; attempt++) {
      const path = [{ x: 0, y: 0 }];
      const used = new Set([key(0, 0)]);
      let lastDir = rnd(4), ok = true;
      for (let i = 1; i < n; i++) {
        const cur = path[path.length - 1];
        const opts = [];
        for (let d = 0; d < 4; d++) {
          const nx = cur.x + DIRS[d][0], ny = cur.y + DIRS[d][1];
          if (used.has(key(nx, ny))) continue;
          // touching an earlier stretch of path (a tight turn) is allowed, just less likely
          let touches = 0;
          for (const [dx, dy] of DIRS) {
            const k2 = key(nx + dx, ny + dy);
            if (k2 !== key(cur.x, cur.y) && used.has(k2)) touches++;
          }
          // weight: keep some momentum, avoid boxing itself in
          let w = 1 + (d === lastDir ? 0.6 : 0);
          let free = 0;
          for (const [dx, dy] of DIRS) if (!used.has(key(nx + dx, ny + dy))) free++;
          if (free === 0 && i < n - 1) continue;          // a dead end
          w += free * 0.25;
          w *= Math.pow(easy ? 0 : 0.18, touches);   // tight turns are possible but uncommon (never in the easy rounds)
          opts.push({ x: nx, y: ny, d, w });
        }
        if (!opts.length) { ok = false; break; }
        let tot = opts.reduce((s, o) => s + o.w, 0), r = Math.random() * tot, pick = opts[0];
        for (const o of opts) { r -= o.w; if (r <= 0) { pick = o; break; } }
        path.push({ x: pick.x, y: pick.y });
        used.add(key(pick.x, pick.y));
        lastDir = pick.d;
      }
      if (ok) return path;
    }
    return null;
  }

  /* ---------- 2. the island ---------- */
  /* How built-up an island is. The first two rounds a player ever plays are easy ones:
     1 = little more than the line itself (a few side squares, none showing a tempting letter);
     2 and 3 = a little more each; then slowly more until the last round of level 1 (see islandFor);
     0 = the full game (level 2 on). */
  const ISLAND = {
    0: { r1: 0.74, r2: 0.55, mass: 0, fill: true, islets: true, decoys: 0.38 },
    1: { r1: 0, r2: 0, mass: 0, fill: false, islets: false, decoys: 0, extras: 3 },
    2: { r1: 0.3, r2: 0.08, mass: 0, fill: false, islets: false, decoys: 0.12 },
    3: { r1: 0.42, r2: 0.16, mass: 0, fill: true, islets: false, decoys: 0.18 }
  };
  // the last easy island of level 1 is still only about 70% of a full one
  const ISLAND_LATE = { r1: 0.55, r2: 0.28, mass: 0, fill: true, islets: true, decoys: 0.3 };
  /* round `easy` of `last`: rounds 1-3 as in the table, then a slow build from round 3 towards ISLAND_LATE */
  function islandFor(easy, last) {
    if (!easy) return ISLAND[0];
    if (easy <= 3 || !last || last <= 3) return ISLAND[Math.min(easy, 3)];
    const t = Math.min(1, (easy - 3) / (last - 3)), a = ISLAND[3], b = ISLAND_LATE, mix = k => a[k] + (b[k] - a[k]) * t;
    return { r1: mix('r1'), r2: mix('r2'), mass: mix('mass'), decoys: mix('decoys'), fill: true, islets: t >= 0.85 };
  }
  function makeIsland(path, letters, easy = 0, last = 0) {
    const P = islandFor(easy, last);
    const land = new Map();
    path.forEach((p, i) => land.set(key(p.x, p.y), { key: key(p.x, p.y), x: p.x, y: p.y, letter: letters[i], isPath: true, pathIdx: i }));

    // Simple coastline: most squares beside the path are land (74%), the rest sea (so the route sometimes runs along
    // the shore), then a thinner second ring, then small inlets filled in.
    const plain = easy === 1 ? new Set(letters) : null;    // round 1: side squares never show a letter of the line
    const add = k => { const [x, y] = k.split(',').map(Number); land.set(k, { key: k, x, y, letter: randLetter(plain), isPath: false, pathIdx: -1 }); };
    const around = (x, y) => DIRS.map(([dx, dy]) => key(x + dx, y + dy));
    const ring1 = [];
    // round 1: just two or three side squares, each touching only one square of the line (and not the start),
    // so almost every step has a single way on
    if (P.extras) {
      const pathIdx = new Map(path.map((p, i) => [key(p.x, p.y), i]));
      const cand = new Map();
      path.forEach(p => around(p.x, p.y).forEach(k => {
        if (land.has(k) || cand.has(k)) return;
        const [x, y] = k.split(',').map(Number);
        const touching = around(x, y).filter(k2 => pathIdx.has(k2));
        if (touching.length === 1 && pathIdx.get(touching[0]) >= 2) cand.set(k, true);
      }));
      shuffle([...cand.keys()]).slice(0, 2 + rnd(P.extras - 1)).forEach(add);
    }
    path.forEach(p => around(p.x, p.y).forEach(k => { if (!land.has(k) && Math.random() < P.r1) { add(k); ring1.push(k); } }));
    // the first and last squares of the line are always inside the island, with land all round them (corners too),
    // so neither end gives itself away by sticking out into the sea
    [path[0], path[path.length - 1]].forEach(p => {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const k = key(p.x + dx, p.y + dy); if (!land.has(k)) { add(k); ring1.push(k); } }
    });
    ring1.forEach(k => { const [x, y] = k.split(',').map(Number); around(x, y).forEach(k2 => { if (!land.has(k2) && Math.random() < P.r2) add(k2); }); });
    // About one island in three gets a decoy mass of land on one side, grown the same way as the island itself
    // (round a hidden 'ghost' route that heads away from the real one). The route never uses it; half its
    // letters are borrowed from the phrase so it looks tempting.
    if (Math.random() < P.mass) {
      const cx = path.reduce((t, p) => t + p.x, 0) / path.length, cy = path.reduce((t, p) => t + p.y, 0) / path.length;
      const coast = [...land.values()].filter(c => around(c.x, c.y).some(k => !land.has(k)));
      // start from a coast square far from the island's middle, heading outwards
      coast.sort((p, q) => Math.hypot(q.x - cx, q.y - cy) - Math.hypot(p.x - cx, p.y - cy));
      const c = coast[rnd(Math.max(1, Math.ceil(coast.length / 4)))];
      const outs = DIRS.filter(([dx, dy]) => !land.has(key(c.x + dx, c.y + dy)))
        .sort((p, q) => (q[0] * (c.x - cx) + q[1] * (c.y - cy)) - (p[0] * (c.x - cx) + p[1] * (c.y - cy)));
      if (outs.length) {
        let [dx, dy] = outs[0], x = c.x, y = c.y;
        const ghost = [];
        for (let st = 0, n = 7 + rnd(6); st < n; st++) {
          if (st > 1 && Math.random() < 0.25) [dx, dy] = Math.random() < 0.5 ? [dy, -dx] : [-dy, dx];
          x += dx; y += dy;
          if (land.get(key(x, y))?.isPath) break;
          ghost.push(key(x, y));
        }
        const decoy = k => { if (land.has(k)) return; add(k); if (Math.random() < 0.5) land.get(k).letter = letters[rnd(letters.length)]; };
        ghost.forEach(decoy);
        const g1 = [];
        ghost.forEach(k => { const [gx, gy] = k.split(',').map(Number); around(gx, gy).forEach(k2 => { if (!land.has(k2) && Math.random() < 0.75) { decoy(k2); g1.push(k2); } }); });
        g1.forEach(k => { const [gx, gy] = k.split(',').map(Number); around(gx, gy).forEach(k2 => { if (!land.has(k2) && Math.random() < 0.4) decoy(k2); }); });
      }
    }
    for (let pass = 0; pass < (P.fill ? 2 : 0); pass++) {
      const fill = [];
      for (const c of land.values()) for (const k of around(c.x, c.y)) {
        if (land.has(k)) continue;
        const [x, y] = k.split(',').map(Number);
        if (around(x, y).filter(k2 => land.has(k2)).length >= 3) fill.push(k);
      }
      fill.forEach(k => { if (!land.has(k)) add(k); });
    }

    if (P.islets) addIslets(land);

    // decoys: a neighbour of path square i that shows the NEXT letter (a tempting wrong turn)
    for (let i = 1; i < path.length - 1; i++) {
      if (Math.random() > P.decoys) continue;
      const p = path[i];
      const opts = DIRS.map(([dx, dy]) => land.get(key(p.x + dx, p.y + dy))).filter(c => c && !c.isPath);
      if (opts.length) opts[rnd(opts.length)].letter = letters[i + 1];
    }
    return land;
  }

  /* Now and then a few smaller islands lie nearby: usually one, sometimes two or three, small or a little larger.
     They never touch the main island (always at least one square of sea between, even corner to corner), so the
     route can never reach them; they just make the sea less empty. */
  function addIslets(land) {
    if (Math.random() > 0.6) return;
    const r = Math.random(), count = r < 0.65 ? 1 : r < 0.9 ? 2 : 3;
    const main = [...land.values()];
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    main.forEach(c => { x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); y0 = Math.min(y0, c.y); y1 = Math.max(y1, c.y); });
    const owner = new Map();                       // islet squares -> which islet
    const gapOK = (x, y, id) => {                  // no land of another island within one square (8 around)
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        const k = key(x + dx, y + dy);
        if (land.has(k) && owner.get(k) !== id) return false;
      }
      return true;
    };
    const nearMain = (x, y, d) => {                // some main-island square within d (chessboard distance)?
      for (let dx = -d; dx <= d; dx++) for (let dy = -d; dy <= d; dy++) { const c = land.get(key(x + dx, y + dy)); if (c && !owner.has(c.key)) return true; }
      return false;
    };
    for (let n = 0; n < count; n++) {
      const seeds = [];
      for (let x = x0 - 6; x <= x1 + 6; x++) for (let y = y0 - 6; y <= y1 + 6; y++)
        if (!land.has(key(x, y)) && !nearMain(x, y, 2) && nearMain(x, y, 4) && gapOK(x, y, n)) seeds.push([x, y]);
      if (!seeds.length) return;
      const [sx, sy] = seeds[rnd(seeds.length)];
      const size = Math.random() < 0.6 ? 3 + rnd(5) : 9 + rnd(9);
      const grow = [[sx, sy]];
      let made = 0;
      while (grow.length && made < size) {
        const [x, y] = grow.splice(rnd(grow.length), 1)[0];
        const k = key(x, y);
        if (land.has(k) || !gapOK(x, y, n) || nearMain(x, y, 1)) continue;
        land.set(k, { key: k, x, y, letter: randLetter(), isPath: false, pathIdx: -1, islet: true });
        owner.set(k, n); made++;
        DIRS.forEach(([dx, dy]) => grow.push([x + dx, y + dy]));
      }
    }
  }

  /* ---------- 3. the solver ----------
     Walks every route from the start that matches the phrase letter by letter.
     A route that has left the true path and still manages to finish a word is
     "bad"; we return the first square where it left so that square can be
     re-lettered. Returns null when the puzzle is clean. */
  function findBadRoute(land, info) {
    const L = info.letters, ends = info.wordEnds;
    const start = [...land.values()].find(c => c.pathIdx === 0);
    const seen = new Set([start.key]);
    let nodes = 0;
    function dfs(c, k, deviated, firstDev) {
      if (++nodes > 250000) throw new Error('search too large');
      if (k === L.length - 1) return null;
      for (const [dx, dy] of DIRS) {
        const n = land.get(key(c.x + dx, c.y + dy));
        if (!n || seen.has(n.key) || n.letter !== L[k + 1]) continue;
        const dev = deviated || n.pathIdx !== k + 1;
        const fd = firstDev || (dev ? n : null);
        if (dev && ends.has(k + 1)) return fd;
        seen.add(n.key);
        const r = dfs(n, k + 1, dev, fd);
        seen.delete(n.key);
        if (r) return r;
      }
      return null;
    }
    return dfs(start, 0, false, null);
  }

  SS.buildPuzzle = function (info, easy = 0, last = 0, lang = 'en') {
    freq = { fr: FREQ_FR, de: FREQ_DE, es: FREQ_ES, it: FREQ_IT }[lang] || FREQ;
    const L = info.letters;
    for (let attempt = 0; attempt < 40; attempt++) {
      const path = makePath(L.length, easy);
      if (!path) continue;
      const land = makeIsland(path, L, easy, last);
      let clean = false;
      try {
        for (let fix = 0; fix < 400; fix++) {
          const bad = findBadRoute(land, info);
          if (!bad) { clean = true; break; }
          if (bad.isPath) break;          // a shortcut between two stretches of path: build a new one
          // re-letter the square where the wrong route branched off
          const ex = new Set([bad.letter]);
          for (const [dx, dy] of DIRS) {
            const nb = land.get(key(bad.x + dx, bad.y + dy));
            if (nb && nb.isPath && nb.pathIdx + 1 < L.length) ex.add(L[nb.pathIdx + 1]);
          }
          bad.letter = randLetter(ex);
        }
      } catch (e) { clean = false; }
      if (!clean) continue;
      return {
        land,
        pathKeys: path.map(p => key(p.x, p.y)),
        startKey: key(path[0].x, path[0].y)
      };
    }
    throw new Error('Could not build a unique puzzle for: ' + info.text);
  };

  SS.cellKey = key;
  SS.DIRS = DIRS;
  SS.shuffle = shuffle;
  SS._findBadRoute = findBadRoute; // exposed for testing
})();
