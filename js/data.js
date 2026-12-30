/* ==========================================================================
   SNAKESPEARE — data.js
   Loads the phrase bank (CSV first, embedded fallback second) and turns a
   phrase into the structures the game needs: the letter sequence, the words
   and the display tokens for the phrase panel.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});

  /* ---------- tiny CSV parser (handles quotes, escaped quotes, newlines) ---------- */
  function parseCSV(text) {
    text = text.replace(/^﻿/, '');
    const rows = [];
    let row = [], field = '', inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += ch;
      } else if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(field); field = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(field); field = '';
        if (row.some(f => f.trim() !== '')) rows.push(row);
        row = [];
      } else field += ch;
    }
    row.push(field);
    if (row.some(f => f.trim() !== '')) rows.push(row);
    const head = rows.shift().map(h => h.trim());
    return rows.map(r => {
      const o = {};
      head.forEach((h, i) => (o[h] = (r[i] || '').trim()));
      return o;
    });
  }

  SS.loadPhrases = async function () {
    let list = null;
    if (/^https?:/.test(location.protocol)) {
      try {
        const res = await fetch('assets/quotes.csv', { cache: 'no-cache' });
        if (res.ok) list = parseCSV(await res.text());
      } catch (e) { /* fall through to embedded copy */ }
    }
    if (!list || !list.length) list = (window.SS_PHRASES || []).slice();
    return list.filter(p => p.phrase && /[A-Za-z0-9]/.test(p.phrase));
  };

  /* ---------- phrase analysis ----------
     letters : ['T','O','B','E', ...]  (only A–Z / 0–9, upper case)
     words   : [{start, end}]           (letter index range, inclusive)
     tokens  : [{word: true, chars:[{ch, li}]}, {space:true}]  for display
  */
  SS.analysePhrase = function (text) {
    const letters = [], words = [], tokens = [], shown = [];   // shown: each letter as written (with its accent)
    const parts = text.trim().split(/\s+/);
    parts.forEach((part, pi) => {
      const chars = [];
      const start = letters.length;
      for (const ch of part) {
        // accented letters (French) are traced as their plain letter but shown with the accent in the phrase box
        const base = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (/^[A-Za-z0-9]$/.test(base)) {
          chars.push({ ch: ch.toUpperCase(), li: letters.length });
          shown.push(ch.toUpperCase()); letters.push(base.toUpperCase());
        } else if (ch === 'ß') {                       // ß (German) is two squares, S then S
          chars.push({ ch: 'S', li: letters.length }); shown.push('S'); letters.push('S');
          chars.push({ ch: 'S', li: letters.length }); shown.push('S'); letters.push('S');
        } else if (ch === 'œ' || ch === 'Œ') {          // œ is two squares, O then E
          chars.push({ ch: 'O', li: letters.length }); shown.push('O'); letters.push('O');
          chars.push({ ch: 'E', li: letters.length }); shown.push('E'); letters.push('E');
        } else chars.push({ ch, li: -1 });
      }
      const end = letters.length - 1;
      const wi = end >= start ? words.length : -1;
      if (wi >= 0) words.push({ start, end });
      tokens.push({ word: true, wi, chars });
      if (pi < parts.length - 1) tokens.push({ space: true });
    });
    const wordEnds = new Set(words.map(w => w.end));
    const wordOf = new Array(letters.length);
    words.forEach((w, i) => { for (let k = w.start; k <= w.end; k++) wordOf[k] = i; });
    return { text, letters, shown, words, tokens, wordEnds, wordOf };
  };

  /* ---------- shuffle-bag so phrases don't repeat until all are used ---------- */
  SS.PhraseBag = class {
    constructor(list) { this.list = list; this.bag = []; }
    next() {
      if (!this.bag.length) {
        this.bag = this.list.map((_, i) => i);
        for (let i = this.bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
        }
      }
      return this.list[this.bag.pop()];
    }
  };
})();
