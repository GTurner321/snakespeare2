# Snakespeare (v2)

Trace a hidden quotation across an island of letters before the tide takes the shore.

## Files

```
index.html               page shell
css/snakespeare.css      all styles
js/phrasedata.js         embedded copy of the phrase bank (fallback)
js/data.js               CSV loader + phrase analysis (letters, words, balanced lines)
js/puzzle.js             path + island generator and the uniqueness solver
js/board.js              canvas renderer: endless sea grid, island, snake, camera
js/bard.js               talking Shakespeare (voice + head wobble + flapping head)
js/audio.js              Greensleeves on a synthesised lute + sound effects
js/game.js               game state, input, tide, scoring, menu, modal screens
assets/phrasedata.csv    the phrase bank (edit this)
assets/shakespeare.jpg   the portrait
```

Plain `<script>` tags (no modules), so it runs from GitHub Pages **or** by double-clicking `index.html`.
When hosted, the game reads `assets/phrasedata.csv`; opened from disk it uses `js/phrasedata.js`.
If you edit the CSV and also want the from-disk version updated, regenerate `phrasedata.js` (same columns, as a JS array).

## How the rules are implemented

- **One route only** – `puzzle.js` searches every route from the start square that matches the phrase. Any wrong route that could
  finish a whole word is broken by re-lettering the square where it branched off. So a word is "right" by letters exactly when it is
  right by squares, and only one route completes the phrase. Each island still gets ~8 tempting dead-end decoys.
- **Wrong word** – letters show light grey while a word is being spelt; when the word completes it turns dark green if right or
  crimson if wrong, and the snake cannot move on until you tap back.
- **Tide** (`game.js`, top constants) – every 5 s: 7 % (first wave) then 12 % of the shore squares flash and sink, plus one wrong square
  beside the snake's head whenever the head has at least two unpicked neighbours. Path squares and picked squares never sink.
- **Start** – the head spins on the dark-green start square; its neighbours flash dark green until the first wave.
- **Score** – 1000 points within 15 s, falling linearly to 0 at 2:00 (−100 per hint). Added to the total only when the phrase is
  finished. Bard's Challenge adds +100 for guessing the author correctly.
- **Modes** – *Bard's Challenge* (asks "did Shakespeare write it?") and *Quote Practice* (no follow-up question). Chosen on the welcome
  screen or in the menu.

## Controls

Tap/click a neighbouring square to grow the snake; tap any square of the snake (or the back button / Backspace) to go back.
Arrow keys / WASD also work. P pauses.

## External resources

Google Fonts (Cinzel, IM Fell English) and Font Awesome 6.5.2 from cdnjs. Speech uses the browser's built-in voices and prefers a
British male voice (e.g. *Daniel* on Apple devices, *Google UK English Male* in Chrome, *Ryan/George* on Windows).
