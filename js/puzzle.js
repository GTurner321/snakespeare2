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
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function randLetter(exclude) {
    for (let i = 0; i < 40; i++) {
      const c = FREQ[rnd(FREQ.length)];
      if (!exclude || !exclude.has(c)) return c;
    }
    const pool = [...ALPHA].filter(c => !exclude || !exclude.has(c));
    return pool[rnd(pool.length)] || 'Z';
  }

  /* ---------- 1. the path ---------- */
  function makePath(n) {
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
          // must not touch any earlier path square other than the current one
          let touches = false;
          for (const [dx, dy] of DIRS) {
            const k2 = key(nx + dx, ny + dy);
            if (k2 !== key(cur.x, cur.y) && used.has(k2)) { touches = true; break; }
          }
          if (touches) continue;
          // weight: keep some momentum, avoid dead ends, drift away from centre early
          let w = 1 + (d === lastDir ? 0.8 : 0);
          let free = 0;
          for (const [dx, dy] of DIRS) if (!used.has(key(nx + dx, ny + dy))) free++;
          w += free * 0.25;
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
  function makeIsland(path, letters) {
    const land = new Map();
    path.forEach((p, i) => land.set(key(p.x, p.y), { key: key(p.x, p.y), x: p.x, y: p.y, letter: letters[i], isPath: true, pathIdx: i }));

    // distance (8-neighbourhood) from the path, up to 3 rings
    const dist = new Map();
    let frontier = path.map(p => key(p.x, p.y));
    frontier.forEach(k => dist.set(k, 0));
    for (let ring = 1; ring <= 3; ring++) {
      const next = [];
      for (const k of frontier) {
        const [x, y] = k.split(',').map(Number);
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          const k2 = key(x + dx, y + dy);
          if (!dist.has(k2)) { dist.set(k2, ring); next.push(k2); }
        }
      }
      frontier = next;
    }
    const keep = new Set();
    for (const [k, d] of dist) {
      if (d === 1) keep.add(k);
      else if (d === 2 && Math.random() < 0.82) keep.add(k);
    }
    for (const [k, d] of dist) {
      if (d !== 3 || Math.random() > 0.32) continue;
      const [x, y] = k.split(',').map(Number);
      if (DIRS.some(([dx, dy]) => keep.has(key(x + dx, y + dy)) && dist.get(key(x + dx, y + dy)) === 2)) keep.add(k);
    }
    // smooth away spiky singletons
    for (let pass = 0; pass < 2; pass++) {
      for (const k of [...keep]) {
        const [x, y] = k.split(',').map(Number);
        const n = DIRS.filter(([dx, dy]) => keep.has(key(x + dx, y + dy)) || land.has(key(x + dx, y + dy))).length;
        if (n <= 1) keep.delete(k);
      }
    }
    for (const k of keep) {
      if (land.has(k)) continue;
      const [x, y] = k.split(',').map(Number);
      land.set(k, { key: k, x, y, letter: randLetter(), isPath: false, pathIdx: -1 });
    }

    // decoys: a neighbour of path square i that shows the NEXT letter (a tempting wrong turn)
    for (let i = 1; i < path.length - 1; i++) {
      if (Math.random() > 0.38) continue;
      const p = path[i];
      const opts = DIRS.map(([dx, dy]) => land.get(key(p.x + dx, p.y + dy))).filter(c => c && !c.isPath);
      if (opts.length) opts[rnd(opts.length)].letter = letters[i + 1];
    }
    return land;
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

  SS.buildPuzzle = function (info) {
    const L = info.letters;
    for (let attempt = 0; attempt < 40; attempt++) {
      const path = makePath(L.length);
      if (!path) continue;
      const land = makeIsland(path, L);
      let clean = false;
      try {
        for (let fix = 0; fix < 400; fix++) {
          const bad = findBadRoute(land, info);
          if (!bad) { clean = true; break; }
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
