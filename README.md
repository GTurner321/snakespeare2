# Phrase Islands (v56) — Snakespeare & Baguettelle

Trace a hidden line of Shakespeare across an island of letters before the tide takes the shore.

## Files

```
index.html               page shell
css/snakespeare.css      all styles
js/quotes.js             embedded copy of the quote bank (fallback when opened from disk)
js/lang/en.js            Fish & Quips: 96 English sayings + 8 bonus
js/lang/fr.js            Baguettelle: 96 French sayings in 12 levels (meanings, wrong meanings, scenes, origins) and Madame's reactions
js/lang/de.js            Sprichwurst: 96 German sayings
js/lang/es.js            Dichorizo: 96 Spanish sayings
js/lang/it.js            Gran Proverbio: 96 Italian sayings
js/langs.js              what each sayings game is: name, voice, piece, colours, its words (coins, levels, quiz lines), level names
js/data.js               CSV loader + phrase analysis
js/puzzle.js             path + island generator and the one-route-only solver
js/board.js              canvas renderer: endless sea grid, island, snake, camera
js/bard.js               Shakespeare's framed portrait + voice (recorded clips only)
js/audio.js              music (about 6 songs per game, generated live on viol, recorder, accordion, piano or mandolin) + sound effects
js/game.js               game state, input, tide, scoring, home screen, the unwinding scroll
assets/quotes.csv        the quote bank (125 quotes from 21 plays; edit this)
assets/passages.json     the lines around each quote, from the play (also js/passages.js)
assets/shakespeare.jpg   the portrait
assets/lafontaine.jpg    La Fontaine's portrait (stands in for Madame if her portrait is missing)
assets/madame.jpg        Madame de Sévigné's portrait (Baguettelle; plaque text in PERSONA.frLady)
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

One audio player is woken by the Enter tap and used for every clip (phones only allow sound from a player started by a tap);
the quote and retort clips are fetched as each phrase begins, and a clip gets up to 8 s to start.

Recorded clips only: put MP3s named as in `assets/voice/lines.csv` into `assets/voice/`. Missing clips are simply silent.
The list (292 clips) is the opening instructions, the short prompts and replies, the first reactions on completing a line
(`praise-…`, e.g. "Well done, good friend!"), and for every quote the quote itself (`quote-<Id>.mp3`) and its retort (`retort-<Id>.mp3`).

When spoken: the instructions once a session on the home screen (not again on returning home), after the opening title's Enter button (browsers allow sound only after a tap);
"Come, let us begin!" on starting; on completing a line, just the quote and the retort, back to back (the little silence at the end of each clip is skipped);
with the voice on, the retort is heard rather than written on the scroll (it appears if its clip doesn't play) (`SPEAK_CHATTER` in `js/game.js` turns the
spoken reactions, questions and replies back on). The question unrolls by itself once he has spoken.
When the tide wins: the quote.

`tools/snakespeare-voices.gs` (Google Apps Script) makes every clip with ElevenLabs into a Drive folder; instructions at its top.

## Rules as implemented (constants at the top of `js/game.js`)

- **Ducats**: 10 on offer per phrase, shown as a stack beside the hourglass. One slips away at 15 s, then the other nine at even
  steps until the glass runs out. The glass runs from 2 minutes for the shortest quotes to 4 for the longest, in steps of 5 s
  (the first, guided phrase always gets 2). The first hint each phrase is free; later hints cost 1 ducat each. Naming the play: +1.
  Won ducats fly one by one into the purse.
- **Hourglass**: flashes gold in the last 20 s, red in the last 5 s. When it runs out, the player can carry on untimed for 1 ducat
  from the purse (no prize for that phrase, but the play bonus still counts), or see the line.
- **Tide**: every 6 s. Shore squares go under on a budget: about every square off the line gone by the time the glass runs out
  plus a minute (`ERODE_SPARE`), so small islands lose fewer per wave; now and then two or three joined squares go together.
  When the head has two or more free neighbours, one wrong square beside it also goes, more slowly (`HEAD_SINK_TIME`). A square
  going under gets thin sea-blue diagonals drawn from bottom left to top right, then the diagonals between them drawn the other
  way, until it is sea.
- **Opening title**: a compact scroll in the bottom two fifths with the title and a line of explanation ending in a round play button
  (the tap lets the browser play sound). Above it the game plays itself: a real puzzle, built and drawn by the same code as the
  game, traced a square at a time (helpers, washed-out squares and all), then another (`startDemo` in `js/game.js`). The
  examples are short, simple lines that are not in the quote bank (`DEMO_LINES`), each a different one in turn, on a low, wide
  island no taller than 6 squares (`DEMO_MAX_ROWS`; taller ones are rebuilt) so it can be shown large. Once an example is traced,
  its play is named just below the box in light gold with a shadow. Play and full screen sit to the right of the explanation. It is silent.
- **Home screen**: the two modes one above the other, the level picker (not on phones), then round icon buttons:
  resume ▶, new phrase ⏭, reset ↺ (the first tap explains, the second does it), get the app, and full screen.
- **Scroll buttons**: icons throughout (read the scene, home, next ⏩; show the line, carry on). Those that change things explain
  on the first tap and act on the second; Next acts at once.
- **Look**: the phrase is on a torn scrap of parchment with a deep shadow; the bar is a light oak plank; the snake is olive with dark
  saddle markings, a spade-shaped head and amber slit-pupilled eyes.
  There is no separate menu or pause: the bar and the home screen cover everything.
- **Bard's Challenge**: retort, then unroll to choose between two plays (+1 ducat), then the explanation and "Read the scene".
  If the quote or retort names someone or somewhere from its play (`GIVEAWAYS` in `js/game.js`), the question is "who said it?" instead.
- **Quote Practice**: any play, all levels, no glass and no ducats. Retort, then "Who spake these words?" (two choices, just for fun), then the explanation and "Read the scene".
- **Wrong turns**: 2 s after first stepping off the true path, the snake slides back, one square at a time, to the last good square. Double-tap the head to step back one square.
- **Letter reveals (helpers)**: when the head lands on the last letter of a word (on the true route), letters of the next word are
  revealed: they flash white once, then stay yellow with a white rim and white letter, with a gold ring. How many depends on the
  quote's level and the word's length (`REVEALS` in `js/game.js`), for words of 3–4 / 5–6 / 7+ letters: levels 1–2 reveal
  1 / 2 / 3; level 3 1 / 2 / 2; level 4 1 / 1 / 2; levels 5–6 0 / 1 / 2; levels 7–10 0 / 1 / 1. A word's first letter is never revealed, and
  never more than half the quote. The first word has no word before it: on level 1 its helpers show as play begins; on later
  levels, if it is long, its second letter (the first square chosen) is the trigger. A quote with no helpers at all gets one on a
  4- or 3-letter word.
- **Easy islands on level 1**: each round of level 1 is on a smaller island that grows slowly (`ISLAND`, `islandFor` in
  `js/puzzle.js`; about 17, 25 and 32 squares for rounds 1–3, then a slow climb to about 70% of full size, roughly 50
  squares, by the thirteenth round). Level 2 on: full islands. Round 1 is little more than the line itself (two or three side
  squares, never showing a letter of the line, no tight turns), with no glass, no ducats and no tide; the phrase box appears
  once the first word is traced, and if the first square isn't tapped within 5 s of play beginning, a note encourages it. Round 2 brings the glass
  and ducats, round 3 the tide, each with a note that goes at the first square chosen. Reset on the home scroll starts the
  rounds again (`snakespeare.rounds`). The step-by-step coach notes are still in the code but resting (`COACH_NOTES`).
- **Idle help**: in any round, 10 s without a tap reveals one more letter of the current word as a helper square, then another
  after 10 s more (`IDLE_HELP` in `js/game.js`).
- **Squares in play**: once play begins (the head stops spinning), the part of the island in play for the current word is shown
  in full colour: every square a word of that length could reach from the end of the word before (or from the start square).
  The rest is washed out. It stays fixed while the word is traced and changes when the next word begins (or as squares sink).
- **Traced line**: each word is shaded a slightly different yellow-green, so the finished words stand apart. The start square stays
  emerald until the first word is traced, then takes the first word's colour.
- **Promotion**: confetti, gold and a fanfare, and a note of what the new rank takes away (`PROMO_NOTES`).
- **Levels and missed quotes**: a quote that runs out of time, is skipped with New phrase, or is left unfinished stays unmastered.
  Bard's Challenge offers the quotes you haven't tried yet first, then brings the missed ones round again; promotion needs every
  quote in your top level mastered. Quote Practice never counts towards rank.
- **Islands**: a little bigger than before; now and then (6 in 10) one to three smaller islands lie nearby, never touching the main
  one, so the route never reaches them. Each square has its own earthy green; the start square is a bright, slightly earthy green; the traced route and revealed letters
  are yellow-green. The sea varies very slightly
  square to square and darkens a little further from the island. About one island in three has a decoy mass of land on one side,
  grown the same way as the island, which the route never uses. Tight turns are possible but uncommon.
- **Read the scene**: passages always begin and end on whole sentences.
- **Hints**: shelved for now (`HINTS_ENABLED` in `js/game.js`).
- **Music**: a different tune on viol or recorder for each phrase: Greensleeves, Scarborough Fair, Drunken Sailor, London Bridge,
  and two originals in period style (The Bard's Pavane, The Sea-Dog's Jig).
- **Sounds**: coins clinking, splashes, right and wrong words (no zoom sounds).

## Baguettelle (French sayings)

A third choice on the home scroll. Its title opens in a scroll with blue, white and red tiles, and La Fontaine takes
Shakespeare's place in the frame. The "snake" is a baguette, the islands use French letter frequencies, and accented letters
are traced as plain letters but shown with their accents in the phrase box. It is phrase practice: no levels, no glass, no
ducats; a saying never comes round again within 5 phrases, then joins the random mix (`FR_GAP`). On finishing: the saying,
a quip from La Fontaine ("Pas mal… for a tourist."), then "What does it mean?" between the real meaning and a plausible other;
then the meaning, the word-for-word, and a short scene showing it in use. The device's own French voice reads the saying,
the quip and the scene (no recordings). The music is French traditional songs (Frère Jacques, Au clair de la lune,
Ah ! vous dirai-je, maman, Alouette) on accordion or guitar. The sayings are in `js/french.js`.

v40: 50 sayings, each with three wrong meanings (one offered at random) and three scenes (one shown at random, not the same
twice running); 38 reactions taken in a shuffled order, and varied right/wrong verdicts. The saying is shown again above its
meaning. Under the scene: "Hear it in English" (the scene read by an English woman's voice; the choice is remembered) and
"Keep it coming round" / "Set aside: I know this one" (set-aside sayings leave the mix; the title scroll can bring them
back). After every 5 sayings (`FR_QUIZ_EVERY`), a quick quiz on those 5 with three choices each. The first Baguettelle
islands are thin and grow over the first rounds (`frRounds`). Madame (a French lady's portrait) replaces La Fontaine once
`assets/madame.jpg` is added; the French voice prefers a woman's voice.

Both games (v40): the head (or baguette) keeps spinning until the first square is chosen. Idle helper: after 10 s without
a tap, only the very next letter to trace is revealed, and nothing further until it is traced. Helper squares can be turned
off with "Helpers" in the sound & help panel (from the next phrase).

## The app

Hosted on GitHub Pages (https), Snakespeare is an installable app: a "Get the app" button appears on the home scroll.
On Android and in Chrome or Edge it opens the browser's install box; on iPhone and iPad it says to tap Share, then
"Add to Home Screen". Installed, it opens full screen (the full-screen buttons are hidden there) with its own icon and works offline (voice clips are saved
as they are first played). Updates pushed to GitHub reach players the next time they open it online.
After a big update, change `VERSION` in `sw.js` to clear old saved copies.

## Controls

On phones (and in the installed app) the text, letters and buttons are much larger, the bar fits the narrowest phones (no coin
stack; the hourglass is enough), the purse is a treasure chest with the count underneath, the full-screen button stays on the bar
(showing expand or compress so full screen can be left again), the portrait sits small above the scroll, and the level
picker is left out (the rank is still shown).

The bar: home, hourglass, ducat stack, purse, sound panel (music on/off, new tune, effects, voice, all sound off), auto-centring on/off (off by default), full screen.
Each phrase opens on the whole island for 1 s, then zooms to the snake over 3 s (fast, then slowing), landing at the zoom you last
left it at; the clock starts when it arrives. On the result scroll the bar stays on top and working.
Tap a neighbouring square to grow the snake (with auto-centring on, the view recentres smoothly, keeping your zoom); tap any square of the snake
(or Backspace) to step back. Drag anywhere else to look around; pinch (or ctrl + scroll / trackpad pinch, or + and −) to zoom.
The crosshairs on the bar glide the view back to the snake's head; a second tap soon after turns auto-centring on or off. Arrow keys / WASD also move. On a scroll, ↓ unrolls the next part.



## v42

- **H on the bar** (both games): helper squares on or off. Off (from the next phrase) doubles the ducats/écus — each coin in
  the stack is worth two, and the result says "no helpers, double". Turning helpers back on mid-phrase brings them at once
  and that phrase earns ordinary coins. (The Helpers button left the sound panel.)
- **Baguettelle has its own home** (reached from Snakespeare's home; it has a Snakespeare button back). The last game
  played is the one the title screen's play button opens. Each game keeps its own purse (`total` ducats, `frTotal` écus)
  and progress (`progress`, `frProgress`).
- **Le Défi**: eight levels of ten sayings (`SS.FRENCH_RANKS`: Touriste, Flâneur, Apprenti, Habitué, Bon vivant,
  Connaisseur, Bel esprit, Académicien; levels set in `LEVELS` in `js/french.js`). Glass, tide and écus as in
  Snakespeare's challenge; a saying is learnt when traced; promotion when all ten of the top level are learnt.
- **Practice**: all sayings or one level; no glass, no écus.
- **Rounds of 8** (`FR_QUIZ_EVERY`): at least one saying in each round is one met before (from an earlier round if
  possible, else earlier in this round; never one set aside), marked "encore une fois". Then a quiz on the round's
  sayings, three choices each — an écu per right answer in Le Défi.
- Time-up scroll in French; the bar stays live over the time-up scroll as well as the results and quiz.
- Softer blue, cream and rose tiles for BAGUETTELLE. 80 sayings. "Kill all the lawyers" left the title-screen examples.


## v43

- **Helper squares surface in the sea** (both games), replacing the H button and the 10-second idle helper. One surfaces
  8 s into play (`SURF_FIRST`), then another 5–15 s after the one before (`SURF_GAP`), on a sea square 1–2 squares from
  the island and on screen. Each fades in over 1 s, stays 1 s, fades out over 1 s (`SURF_IN/HOLD/OUT`), rocking gently;
  tappable throughout. Tapping one reveals a letter of the current word: first a later letter, then the next letter,
  then any other (counted per word; if the word is all shown, the next word). Ignore them and the phrase is all your
  own. The planned helpers at each next word stay. No coin cost and no doubling (the ×2 scheme is gone).
  Code: `surfaceTick`, `surfSpot`, `helperTargets`, `takeSurfacer` in game.js; drawn in board.js.
- **Phone title screen fits itself** (`fitSplash`): margins at top, bottom (about 3.5% of the height) and sides (about 7%
  of the width), then the largest phrase and scroll text (`--sp-k`, `--sp-ph`) that still leaves room for a six-row
  island between them. The phrase's line-breaking now allows for the panel's real width, so nothing spills out.

## v44

- **No helper bonus** (both games' timed modes): win a phrase without tapping any sea helper and the coins are doubled.
  The coins fly to the purse once, the stack refills and flies a second time, with a quiet "no helper bonus" label just
  above the bar; the result says "no helper bonus ×2". (`payCoins`, `this.bonus`, `this.surfUsed`.)

## v45

- **Fraser Island Games**: the opening title is now the collection's (FRASER / ISLAND tiles, "games"), with a button for
  each game — Snakespeare and Baguettelle — opening that game's home (Bard's Challenge / Quote Practice, or Le Défi /
  Practice). The game played last glows. Both homes have a beach-umbrella icon back to this title. The Snakespeare
  example still plays behind it, no wider than 11 squares (`DEMO_MAX_COLS`) and no taller than 6. App name, page title and
  home-screen name are now Fraser Island Games.
- **Sea helpers**: fade in 2 s, stay 2 s, fade out 2 s (tappable for all 6 s); the first at 10 s, then every 8–20 s.
  Never on a square touching the island (not even corner to corner): 2–3 squares out, further only if those are off
  screen, and always fully on screen (none if no sea is in view).
- **No automatic helper letters** (`AUTO_HELPERS = false`): letters are revealed only by tapping a sea helper. The
  promotion notes about fewer helpers are gone.

## v46

- The collection is now **Phrase Islands** (PHRASE / ISLANDS tiles; page title, app name and home-screen name).
- Baguettelle, on finishing a saying: a short praise (`SS.FRENCH_QUIPS`: Pas mal ! · Oh là là, c'est bon ! · Formidable !
  · Super ! · Voilà ! · Très bien ! · Ça va ! · Magnifique ! · Bravo ! · Chapeau ! · Superbe ! · Bien joué ! · Parfait !
  · Bon ! · Excellent ! · Très bon !), then the saying, then its word-for-word English — all spoken by Madame's French
  voice, and the word-for-word line shown under the saying. The 38 longer quips are gone. The verdict for a right meaning
  never repeats the praise just given.

## v47

- **Le Défi, reworked**: 10 levels of 8 sayings (ranks: Touriste, Flâneur, Apprenti, Habitué, Bon vivant, Gourmet,
  Connaisseur, Bel esprit, Érudit, Académicien; levels from `ORDER` in french.js). A level: its 8 sayings each traced
  once (one the sea takes comes back later), then a quiz on those 8; a wrong answer returns as a "Redemption" question
  until all are right; then the next level opens. An écu per quiz answer right first time.
- **Reviews**: on reaching level 3, a review of 3 islands — the sayings missed most so far (`frMist`: wrong meanings,
  sayings lost to the sea, wrong quiz answers) — or skip to level 3. After each later level, an optional review of 3
  earlier sayings (the one missed most plus two others).
- **Grand Tour** after level 10: laps of 8 sayings from all 80 (a few of the missed most), then a quiz on 8 more from
  all 80, round and round, still earning écus. A Grand Tour button joins the level grid.
- Old Baguettelle level progress restarts once for the new levels (purse kept). Practice keeps its quiz every 8, now
  with redemption questions too.
- **No helper bonus** is +1 coin, flown in on its own after the others (no label; the result says "+1 no helper bonus").
- **Sea helpers**: fade in 4 s, stay 4 s, fade out 2 s; next one 5–20 s after the last appeared (they may overlap, never
  on the same square); a much gentler bob and rock.
- French music: accordion or the recorder (flute) used in Snakespeare (no more guitar).
- The keep-in-view (crosshairs) button is hidden; its code is kept. The sound panel and toasts sit above every scroll.
- Homes: no Snakespeare/Baguettelle buttons; the beach umbrella, first in the row of icons, leads back to the games.
- Title screen: full screen is a small round button at the top right; the game buttons are stacked; the scroll keeps
  a margin from the screen's edges; the phone sizes follow the screen's height (not just what the browser bars leave),
  so they're about the same in and out of full screen.

## v48

- **Sea helpers**: fade in 4 s, stay 8 s, fade out 2 s; 2 or 3 afloat at once (chosen per phrase), each 1.5–6 s after
  the one before; at most 5 can be used in a phrase. Each reveals a hidden letter of the current word (the next word if
  this one is all showing), any of them but more often a later one.
- **Bonuses** (timed play, both games): +5 for using no helpers, one less for each used (`HELPER_BONUS`); +1 for a path
  with no wrong turns (`CLEAN_BONUS`). Each flies to the purse on its own after the time coins; the result lists them.
- **Islands**: only the first phrase of each game is small; every phrase after is a full island (`ISLAND_GROWTH` rests).
- **The tide and the glass**: the last spare square goes just as the glass runs out (`ERODE_SPARE = 0`). A square beside
  the head goes on fewer waves (`HEAD_SINK_CHANCE`), and comes out of the same budget.
- **Baguettelle**: "Keep it coming round" and the set-aside line are gone; an **Origin** button (book) shows where each
  saying comes from and the nearest English saying (`origin`, `english` in french.js).
- Homes: Practice is an icon (open book) beside the umbrella. The home icon is hidden on any scroll shown with the bar.
- Title: game names centred and larger, explanation on the line below ("Shakespeare's quotes"), bigger snake tile.
  Choosing a game switches to full screen where the phone allows (full screen is the standard).
- Phone scrolls keep a clear margin from both edges in every mode (`--scroll-w`).

## v49

- **Sea helpers**: five per phrase, each on its own cycle (`helpSlots`): surfaces 2–3 squares off the island (on screen
  or not), fades in 4 s, stays 8 s, fades out 2 s, rests 1–5 s, surfaces somewhere else; first appearances 2–12 s in.
  One that's used is gone for the rest of the phrase.
- **Head-neighbour erosion** much rarer (`HEAD_SINK_CHANCE = 0.12`).
- **Reading glasses** on every scroll (top roller, right): larger text (remembered); nothing is folded away, the scroll
  scrolls.
- **Shakespeare's voice**: the recorded clips rest (`RECORDED = false` in bard.js); lines are spoken by the device's
  English voice, a British man's where there is one, slower and lower (`BARD_RATE`, `BARD_PITCH`).
- **Baguettelle**: 96 sayings, 12 levels of 8 (new ranks Sage and Maître before Académicien; Grand Tour after level 12).
  Plainer English for meanings, scene translations and "In English" where the old idiom might not be known (e.g. "To say
  it like it is" for "Appeler un chat un chat"). Review is the default after a level; the other button is "Skip review".

## v50

- **Three new sayings games** (practice only for now; levels and quizzes to come), in `js/sayings.js`:
  Sprichwurst (German: a bratwurst with a straight line of ketchup and a weaving line of mustard), Dichorizo (Spanish:
  a chorizo with a slice on every third square), Gran Proverbio (Italian: a red racing car trailing the flag). Eight
  sayings each, with wrong meanings, scenes, origins and English matches; praise, verdicts and the question in each
  language, spoken in that language's voice. Their own home (Play, umbrella, full screen); no portrait yet.
  German islands handle ß (two S squares); each language has its own letter frequencies for the decoys.
  Music: German folk songs (Alle meine Entchen, Hänschen klein) on accordion or recorder; La cucaracha for Spanish;
  Italian uses the English tunes for now.
- **Title screen**: the four sayings games two by two with softened flags, Snakespeare across the bottom.
- **Reading glasses**: running text about twice the size; titles and buttons a third larger.

## v51

- Fixed: Baguettelle crashed (blank scroll) after playing another language — a function was calling itself.
- Every sayings game now has the full Défi: 30 sayings each in levels of 8 (4 levels), its own timer, quizzes, reviews,
  coins (Taler / doblones / fiorini), level names (German: Tourist … Dichter und Denker; Spanish and Italian: Turista … Académico / Accademico),
  and its own start word (Los geht's! / ¡Vamos! / Andiamo!).
- Pieces: bratwurst and chorizo have even, round ends; the chorizo is cut into slices on the straights.
  The Italian flag starts square, waves slower and softer, and stops at the car's tail.
- Glasses on the torn-paper phrase: half as large again (the lines re-break to fit).
- Title: the games one per row; flags toned down.
- After a saying: "Hear it in English" and "Repeat in German/Spanish/Italian"; it always starts in the game's language.
- Music: about six songs per game (new German, Spanish and Italian songs, two more French), a piano, and a mandolin for Italian.
  No music on the Phrase Islands title (it starts again with a game).
- Files: the sayings live in `js/lang/` (one file per language) and `js/langs.js` describes each game.
  Adding a language = a new `js/lang/xx.js`, an entry in `js/langs.js`, a script tag, and a few songs.

## v52

- The phrase's glasses now respond to taps (the torn paper lets taps through to the sea, except on the glasses).
- Glasses buttons are larger everywhere; big text is 1.75× (was 2×); the title tiles no longer push the scroll off the screen.
- The title page scrolls: the example phrase and island keep the top two fifths, the game list starts below and scrolls up (desktop too).
- Shakespeare's voice: a man's voice at normal speed, slightly deeper (pitch 0.85). It looks for British men first, then any English man's voice, and avoids women's voices.
- After a saying: "Hear it in English", "Repeat in …" and "Origin" one under another.
- 20 more sayings each for German, Spanish and Italian (50 each), with wrong meanings, three scenes each, origins and English equivalents.
  Levels: 6 per language (8, 8, 8, 8, 9, 9); the level names spread so the last level is the grandest.

## v53

- German, Spanish and Italian now have 96 sayings each, matching Baguettelle: 12 levels of 8, with all twelve level names.
  The later levels have the longer, funnier and less familiar ones (e.g. "Mein Name ist Hase, ich weiß von nichts",
  "Estar más perdido que un pulpo en un garaje", "Ogni scarrafone è bello a mamma sua").
- Every saying has three wrong meanings, three scenes (never the same one twice running), an origin and an English equivalent.

## v54

- New game: **Fish & Quips**, 96 English sayings (12 levels of 8), a battered fish with chips beside the straights, shillings,
  a softened St George flag. After a saying: choose its meaning, then a little English scene, with "Hear it again" and "Origin".
- Every sayings game has a **bonus level** of 8 (level 13, gold button, rank Legend / Immortel / Legende / Leyenda / Leggenda)
  after level 12, before the Grand Tour. Sayings marked `bonus: true` in the js/lang files.
- After answering: the verdict, then the saying, what it says word for word ", or," what it means (spoken that way too).
- Helpers: about eleven float round the island so one is always in reach; only five can be used, and the fifth sinks the rest.
  A used helper's gold square flies to the letter it lights; one tapped when there's nothing to show isn't used up.
- The opening glide can be cut short: the first tap starts the game.
- Islands: the first and last squares always have land all round; the one-sided decoy land mass is gone.
- Chorizo: cut into pieces on the straights with a slice lying beside each cut.
- Scroll buttons: rounded wooden squares that always fit in one row; home buttons carry their game's flag faintly (Snakespeare's green).
  Button words stay on one line (shrinking if need be). Glasses are sea blue. Practice has a Back button.
- Title: no game picked out in green; dragging on the buttons scrolls.
- The scroll keeps its top margin when the bar is showing (big text no longer pushes it off the top).
- No portrait for the sayings games for now (Shakespeare keeps his).
- Shakespeare's voice: a known man's voice is used where the phone has one; otherwise the pitch goes much deeper.

## v55

- All five sayings games follow one pattern. Question: praise, the saying, word for word, then "What does it mean?" (always spoken).
  Answer: verdict, the saying, "word for word, or, meaning". All of it in the game's own voice (a French voice reading the
  English, which is the fun of it); an English voice is heard only when the scene is switched to English.
- Sayings whose word-for-word version gives the meaning away (it *is* the English idiom, e.g. "Better late than never",
  "head in the clouds") are shown without it (`plain`, worked out in js/langs.js; a few checked by hand keep theirs).
  34 meanings that echoed their literal were rewritten as plain explanations.
- Meaning choices: larger, wrapping, centred; the buttons grow to fit. Other buttons: main words on one line, explanation beneath.
- Home buttons: a thin outline in the house's colour round the faint flag.
- Fish & Quips: a new fish for each word (it turns on the spot at the start of each word); earlier words keep a scattering of chips.
- The Italian game is now **Linguine**: a bowl of pasta with tomato sauce turning on the first square, and one thin strand of
  linguine wriggling from it, looping on the straights.
- Snakespeare: the recorded voice clips are back on (assets/voice/*.mp3, named as in lines.csv). Any clip that's missing or
  won't load is spoken by the device voice instead, so nothing goes silent.

## v56

- The Italian game is renamed **Linguine** (the pasta, with *lingua* inside it).
