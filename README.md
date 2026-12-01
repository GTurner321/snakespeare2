# Snakespeare (v3)

Trace a hidden line of Shakespeare across an island of letters before the tide takes the shore.

## Files

```
index.html               page shell
css/snakespeare.css      all styles
js/quotes.js             embedded copy of the quote bank (fallback when opened from disk)
js/data.js               CSV loader + phrase analysis
js/puzzle.js             path + island generator and the one-route-only solver
js/board.js              canvas renderer: endless sea grid, island, snake, camera
js/bard.js               Shakespeare's framed portrait + voice (recorded clips or browser voice)
js/audio.js              music (3 tunes x 5 instruments, generated live) + sound effects
js/game.js               game state, input, tide, scoring, menu, the unwinding scroll
assets/quotes.csv        the quote bank (edit this)
assets/shakespeare.jpg   the portrait
assets/voice/lines.csv   every line Shakespeare speaks, with the clip file name for each
```

Plain `<script>` tags, so it runs from GitHub Pages or by double-clicking `index.html`.
Hosted, it reads `assets/quotes.csv`; from disk it uses `js/quotes.js` (regenerate it if you edit the CSV).

## Quote bank format (`assets/quotes.csv`)

| column  | what it is |
|---------|------------|
| Id      | unique number (also names the voice clip `gloss-<Id>.mp3`) |
| phrase  | the line to trace |
| play    | play title; Quote Practice offers one button per play |
| scene   | e.g. `Act 3, Scene 1` |
| speaker | who says it |
| gloss   | Shakespeare's short, antique-flavoured explanation, spoken on completion |
| context | who says it to whom, why, and why it matters (shown after the play question) |

Wrong answers in the Bard's Challenge come from the plays in the bank plus a fixed list of other famous plays (`PLAY_POOL` at the top of `js/game.js`).

## Shakespeare's voice

Browser voices cannot do regional accents. For a West Country old salt, record (or generate) the lines in
`assets/voice/lines.csv` as MP3s named exactly as listed, and put them in `assets/voice/`. Any clip that exists is
played; any that is missing falls back to the browser's voice (slowed and lowered). Clips work when hosted; most browsers
also play them from disk.

## Rules as implemented (tuning constants at the top of `js/game.js`)

- **Time**: 3 minutes (hourglass). 1000 points within 15 s, falling linearly to 0 at 3:00; −100 per hint. Added to the total only on completion.
- **Tide**: every 5 s, 3.5 % (first wave) then 6 % of shore squares flash and sink, plus one wrong square beside the head whenever the head has at least two unpicked neighbours. Path and picked squares never sink.
- **One route only**: no wrong route can complete even a single word, so a word is right by letters exactly when it is right by squares.
- **Bard's Challenge**: after the gloss, unroll the scroll to name the play (4 choices, +100 if right), then the context.
- **Quote Practice**: choose a play (or all); after the gloss, unroll for the context. No question.
- **Home button**: back to the start menu (the current game pauses; the × resumes it).
- **×** on the result scroll closes it; the bottom bar then shows a Next button.

## Controls

Tap a neighbouring square to grow the snake; tap any square of the snake (or Backspace) to step back.
Arrow keys / WASD also work. P pauses. On a scroll, ↓ unrolls the next part.
