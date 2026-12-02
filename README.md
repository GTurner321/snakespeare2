# Snakespeare (v5)

Trace a hidden line of Shakespeare across an island of letters before the tide takes the shore.

## Files

```
index.html               page shell
css/snakespeare.css      all styles
js/quotes.js             embedded copy of the quote bank (fallback when opened from disk)
js/data.js               CSV loader + phrase analysis
js/puzzle.js             path + island generator and the one-route-only solver
js/board.js              canvas renderer: endless sea grid, island, snake, camera
js/bard.js               Shakespeare's framed portrait + voice (recorded clips only)
js/audio.js              music (5 tunes on viol or recorder, generated live; random per phrase) + sound effects
js/game.js               game state, input, tide, scoring, menu, the unwinding scroll
assets/quotes.csv        the quote bank (edit this)
assets/shakespeare.jpg   the portrait
assets/voice/lines.csv   the 90 clips Shakespeare can speak (80 retorts + 10 short prompts), with file names
```

Plain `<script>` tags, so it runs from GitHub Pages or by double-clicking `index.html`.
Hosted, it reads `assets/quotes.csv`; from disk it uses `js/quotes.js` (regenerate it if you edit the CSV).

## Quote bank format (`assets/quotes.csv`, 80 quotes)

| column      | what it is |
|-------------|------------|
| Id          | unique number (also names the voice clip `retort-<Id>.mp3`) |
| level       | 1–10; set from quote length and hard words, 8 per level (edit freely) |
| phrase      | the line to trace |
| play, scene, speaker | where it comes from |
| retort      | Shakespeare's one-line quip on completion: old language, modern weariness |
| explanation | meaning, who says it to whom and why, and why it matters |

Levels are ranks: Scullion, Groundling, Apprentice, Journeyman, Player, Merchant, Squire, Knight, Courtier, Master of the Revels.
Master every quote in your top level (Bard's Challenge) to be promoted. Any unlocked level can be replayed from the start menu.
Progress, ducats and settings are kept in the browser (localStorage).

## Shakespeare's voice

Recorded clips only: put MP3s named as in `assets/voice/lines.csv` into `assets/voice/`. Missing clips are simply silent.

## Rules as implemented (constants at the top of `js/game.js`)

- **Time**: 3 minutes. 1000 ducats within 15 s, falling linearly to 0 at 3:00; −100 per hint; +100 for naming the play.
- **Tide**: every 5 s, 3.5 % (first wave) then 6 % of shore squares sink, plus one wrong square beside the head when it has two or more free neighbours.
- **Bard's Challenge**: retort → unroll → choose between two plays → explanation.
- **Quote Practice**: choose a play; retort → unroll → explanation.
- **Music**: a different tune on viol or recorder for each phrase (Greensleeves, Scarborough Fair, Drunken Sailor, and two originals in period style: The Bard's Pavane, The Sea-Dog's Jig).

## Controls

Each phrase opens on the whole island for 2 s, then glides in to the snake over 5 s; the clock starts when it arrives.
Tap a neighbouring square to grow the snake (the view recentres smoothly, keeping your zoom); tap any square of the snake
(or Backspace) to step back. Drag anywhere else to look around; pinch (or ctrl + scroll / trackpad pinch, or + and −) to zoom.
Arrow keys / WASD also move. P pauses. On a scroll, ↓ unrolls the next part.

`tools/snakespeare-voices.gs` is an Apps Script that makes all the voice clips in one go with ElevenLabs.
