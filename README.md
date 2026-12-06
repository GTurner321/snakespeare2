# Snakespeare (v18)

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
js/audio.js              music (6 tunes on viol or recorder, generated live; random per phrase) + sound effects
js/game.js               game state, input, tide, scoring, home screen, the unwinding scroll
assets/quotes.csv        the quote bank (125 quotes from 21 plays; edit this)
assets/passages.json     the lines around each quote, from the play (also js/passages.js)
assets/shakespeare.jpg   the portrait
assets/voice/lines.csv   the clips Shakespeare can speak (retorts + short prompts), with file names (voice is on hold)
assets/sfx/               optional recorded sound effects (see the README inside)
assets/icons/            app icons
manifest.json            makes it installable as an app
sw.js                    service worker: keeps it working offline once installed
```

Plain `<script>` tags, so it runs from GitHub Pages or by double-clicking `index.html`.
Hosted, it reads `assets/quotes.csv`; from disk it uses `js/quotes.js` (regenerate it if you edit the CSV).

## Quote bank format (`assets/quotes.csv`, 125 quotes)

| column      | what it is |
|-------------|------------|
| Id          | unique number (also names the voice clip `retort-<Id>.mp3`) |
| level       | 1–10; set from quote length and hard words, 8 per level (edit freely) |
| phrase      | the line to trace |
| play, scene, speaker | where it comes from |
| retort      | Shakespeare's one-line quip on completion: old language, modern weariness |
| explanation | meaning, who says it to whom and why, and why it matters |
| link        | the scene on shakespeare.mit.edu (public domain text) |

Every quote's act, scene and speaker was checked against the MIT Complete Works. Passages for "Read the scene" come from the same text.

Levels are ranks: Scullion, Groundling, Apprentice, Journeyman, Player, Merchant, Squire, Knight, Courtier, Master of the Revels.
Master every quote in your top level (Bard's Challenge) to be promoted. Any unlocked level can be replayed from the home screen.
Progress, ducats and settings are kept in the browser (localStorage).

## Shakespeare's voice

Recorded clips only: put MP3s named as in `assets/voice/lines.csv` into `assets/voice/`. Missing clips are simply silent.
The list (292 clips) is the opening instructions, the short prompts and replies, the first reactions on completing a line
(`praise-…`, e.g. "Well done, good friend!"), and for every quote the quote itself (`quote-<Id>.mp3`) and its retort (`retort-<Id>.mp3`).

When spoken: the instructions on the home screen, after the opening title's Enter button (browsers allow sound only after a tap);
"Come, let us begin!" on starting; on completing a line, just the quote and the retort, close together (`SPEAK_CHATTER` in `js/game.js` turns the
spoken reactions, questions and replies back on). The question unrolls by itself once he has spoken.
When the tide wins: the quote.

`tools/snakespeare-voices.gs` (Google Apps Script) makes every clip with ElevenLabs into a Drive folder; instructions at its top.

## Rules as implemented (constants at the top of `js/game.js`)

- **Ducats**: 10 on offer per phrase, shown as a stack beside the hourglass. One slips away at 15 s, then the other nine at even
  steps until the glass runs out at 2:00. The first hint each phrase is free; later hints cost 1 ducat each. Naming the play: +1.
  Won ducats fly one by one into the purse.
- **Hourglass**: flashes gold in the last 20 s, red in the last 5 s. When it runs out, the player can carry on untimed for 1 ducat
  from the purse (no prize for that phrase, but the play bonus still counts), or see the line.
- **Tide**: its first 5 s wait begins after the start squares have lit four times round (0.4 s a square); then every 5 s, 2 % (first wave) then 3.4 % of shore squares sink, plus one wrong square beside the head when it has two or
  more free neighbours. It keeps going if the player carries on untimed,
  stopping by itself once only the route is left.
- **Opening title**: the title and an Enter button (the tap lets the browser play sound).
- **Home screen**: the two modes one above the other, the level picker (not on phones), then round icon buttons:
  resume ▶, new phrase ⏭, reset ↺ (the first tap explains, the second does it), get the app, and full screen.
  There is no separate menu or pause: the bar and the home screen cover everything.
- **Bard's Challenge**: retort, then unroll to choose between two plays (+1 ducat), then the explanation and "Read the scene".
  If the quote or retort names someone or somewhere from its play (`GIVEAWAYS` in `js/game.js`), the question is "who said it?" instead.
- **Quote Practice**: any play, all levels, no glass and no ducats. Retort, then "Who spake these words?" (two choices, just for fun), then the explanation and "Read the scene".
- **Wrong turns**: 2 s after first stepping off the true path, the snake slides back, one square at a time, to the last good square. Double-tap the head to step back one square.
- **Letter reveals**: for each word of 5+ letters, the last letter of the word before it is the trigger;
  landing on it on the true route makes a letter of the long word (never its first two) flash once and then turn a bright yellow-green, with a gold ring.
  If the first word has 5+ letters, its second letter (the first square chosen) reveals one of its last two letters. A phrase
  with no 5-letter word gets one reveal on a 4-letter word, or failing that a 3-letter word.
  Easier quotes get more (`AID_EXTRA`, `AID_AT_START` in `js/game.js`): level 1 has two letters of its first word showing as play
  begins (letters of later words only ever appear once the word before is finished) and two more triggered reveals; level 2 two more triggered; level 3 one more. Two reveals may fall in one word; never more than
  45% of a quote's letters. Revealed squares flash white once, then stay yellow with a white rim and white letter.
- **X marks the spot**: on levels 1 and 2 the final square wears a black badge with a white X (`X_MARK_LEVELS`).
- **Promotion**: confetti, gold and a fanfare, and a note of what the new rank takes away (`PROMO_NOTES`).
- **Levels and missed quotes**: a quote that runs out of time, is skipped with New phrase, or is left unfinished stays unmastered.
  Bard's Challenge offers the quotes you haven't tried yet first, then brings the missed ones round again; promotion needs every
  quote in your top level mastered. Quote Practice never counts towards rank.
- **Islands**: each square has its own earthy green; the start square is a bright, slightly earthy green; the traced route and revealed letters
  are yellow-green. At the start the land squares beside the snake light in turn (right, down, left, up; sea skipped), four times round. The sea varies very slightly
  square to square and darkens a little further from the island. About one island in three has a decoy mass of land on one side,
  grown the same way as the island, which the route never uses. Tight turns are possible but uncommon.
- **Read the scene**: passages always begin and end on whole sentences.
- **Hints**: shelved for now (`HINTS_ENABLED` in `js/game.js`).
- **Music**: a different tune on viol or recorder for each phrase: Greensleeves, Scarborough Fair, Drunken Sailor, London Bridge,
  and two originals in period style (The Bard's Pavane, The Sea-Dog's Jig).
- **Sounds**: coins clinking, splashes, right and wrong words (no zoom sounds).

## The app

Hosted on GitHub Pages (https), Snakespeare is an installable app: a "Get the app" button appears on the home scroll.
On Android and in Chrome or Edge it opens the browser's install box; on iPhone and iPad it says to tap Share, then
"Add to Home Screen". Installed, it opens full screen (the full-screen buttons are hidden there) with its own icon and works offline (voice clips are saved
as they are first played). Updates pushed to GitHub reach players the next time they open it online.
After a big update, change `VERSION` in `sw.js` to clear old saved copies.

## Controls

On phones (and in the installed app) the text, letters and buttons are much larger, the bar spans the screen (no coin
stack; the hourglass is enough), the purse is a treasure chest, the portrait sits small above the scroll, and the level
picker is left out (the rank is still shown).

The bar: home, hourglass, ducat stack, purse, sound panel (music on/off, new tune, effects, voice, all sound off), auto-centring on/off (off by default), full screen.
Each phrase opens on the whole island for 1 s, then zooms in to the snake over 3 s (fast, then slowing; always closer than the island view,
otherwise at your last zoom); the clock starts when it arrives.
Tap a neighbouring square to grow the snake (with auto-centring on, the view recentres smoothly, keeping your zoom); tap any square of the snake
(or Backspace) to step back. Drag anywhere else to look around; pinch (or ctrl + scroll / trackpad pinch, or + and −) to zoom.
The crosshairs button on the bar turns auto-centring on or off. Arrow keys / WASD also move. On a scroll, ↓ unrolls the next part.

