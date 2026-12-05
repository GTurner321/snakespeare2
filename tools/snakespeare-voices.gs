/**
 * SNAKESPEARE — bulk voice-clip maker (Google Apps Script + ElevenLabs)
 *
 * Makes every line Shakespeare speaks as an MP3 in a Drive folder named "Snakespeare voice".
 *
 * ONE-TIME SETUP
 *  1. The voice is already chosen (DEFAULT_VOICE_ID below). To use another, in ElevenLabs go to
 *     Voices → My Voices → ⋯ → Copy voice ID, and paste it there.
 *  2. In ElevenLabs: your profile → API Keys → create a key and copy it.
 *  3. Here in Apps Script: Project Settings (cog) → Script properties → add
 *       ELEVENLABS_KEY = your API key   (keep this secret)
 *     The voice is set below (DEFAULT_VOICE_ID). To try another voice, change it there or add a
 *     script property VOICE_ID, which wins.
 *
 * USE
 *  - Run makeTestClips() first: it makes 3 clips so you can check the voice.
 *  - Then run makeAllClips(). Files that already exist are skipped, so if Apps Script stops
 *    at its 6-minute limit, just run it again and it carries on.
 *  - Don't like a clip? Delete it from the Drive folder (or tweak the text below) and run again.
 *  - When done: right-click the Drive folder → Download (gives a zip). Unzip the MP3s into
 *    the game's assets/voice/ folder.
 *
 * COST: about 7,278 characters in total (167 clips). The free plan gives about 10,000 credits a month
 * (check your plan), so it may take two months: run makeAllClips() again when credits renew and it
 * carries on where it stopped. Easiest-level quotes come first, so the early game is voiced first.
 */

const FOLDER_ID = '12iC_SHOSWm6UVfbCoaIBkR6Rd-qn2XX7';   // your Drive folder of clips (leave '' to use/create one by name)
const FOLDER_NAME = 'Snakespeare voice';
const DEFAULT_VOICE_ID = 'JBFqnCBsd6RMkjVDRZzb';   // the voice chosen in ElevenLabs
const MODEL_ID = 'eleven_multilingual_v2';
const VOICE_SETTINGS = {
  stability: 0.5,          // lower = more expressive, higher = steadier
  similarity_boost: 0.75,
  style: 0.35,              // a little theatrical flair
  use_speaker_boost: true,
  speed: 0.9                // a touch slower than normal (range 0.7 to 1.2)
};

/* [file name without .mp3, text]. Copied from assets/voice/lines.csv: the opening instructions and prompts,
   the first reactions (praise-…), then each quote's retort (easiest level first). */
const LINES = [
  // spoken spellings differ from the screen where the voice mispronounces: "Fie" is said "fye"
  ["line-intro-1", "Start at the emerald square and trace the line of Shakespeare. The sea swalloweth the shore, and the glass runneth two minutes, so be swift for more ducats."],
  ["line-welcome-1", "Come, let us begin!"],
  ["line-question-1", "Which play, good friend?"],
  ["line-question-2", "Name the play, if thou canst!"],
  ["line-question-3", "Whence came these words?"],
  ["line-who-1", "Who spake these words?"],
  ["line-who-2", "Whose tongue gave breath to this?"],
  ["line-who-3", "And who, pray, said it?"],
  ["line-right-1", "Aye, thou hast it!"],
  ["line-right-2", "Well judged, by my troth!"],
  ["line-right-3", "Bravely answered!"],
  ["line-right-4", "Thou art a scholar, sirrah!"],
  ["line-right-5", "Even so! Thy wit is sharp."],
  ["line-right-6", "Right, as sure as Thames is wet!"],
  ["line-wrong-1", "Alack, not that one!"],
  ["line-wrong-2", "Nay, thou art wide of the mark!"],
  ["line-wrong-3", "Fye! A false scent."],
  ["line-wrong-4", "O, thou art deceived!"],
  ["line-wrong-5", "Not so, good friend. Read on."],
  ["line-wrong-6", "Out upon it! The other play."],
  ["line-timeout-1", "Alas, the sands are run!"],
  ["line-timeout-2", "Thy time is spent!"],
  ["line-timeout-3", "The glass is empty, friend!"],
  ["line-timeout-4", "Time, that old thief, hath caught thee!"],
  ["line-reveal-1", "Here is the line thou sought."],
  ["line-reveal-2", "Mark it well for next time."],
  ["line-promoted-1", "Promoted! Mind thy manners now."],
  ["praise-swift-1", "Swift as a shooting star!"],
  ["praise-swift-2", "Fleeter than Puck!"],
  ["praise-swift-3", "Lightning in a bottle!"],
  ["praise-swift-4", "Quick as thought itself!"],
  ["praise-good-1", "Nobly traced!"],
  ["praise-good-2", "Well done, good friend!"],
  ["praise-good-3", "A fine piece of work!"],
  ["praise-good-4", "Neatly woven!"],
  ["praise-slow-1", "Slow, but sure!"],
  ["praise-slow-2", "Better late than never!"],
  ["praise-slow-3", "Thou got there, i' faith!"],
  ["praise-slow-4", "Patience is a virtue!"],
  ["praise-overtime-1", "Won by sheer persistence!"],
  ["praise-overtime-2", "Dogged as a bulldog!"],
  ["praise-overtime-3", "Never say die!"],
  ["retort-13", "Mine own war is with a coffee stain upon my doublet."],
  ["retort-19", "Ask any soul who hath tried to choose a username."],
  ["retort-22", "He said the same of Rosaline but a day ago. Fickle youth!"],
  ["retort-26", "Had he but waited one minute more, I'd have had a comedy."],
  ["retort-35", "The four sweetest words a teacher knoweth."],
  ["retort-40", "The cruellest cut cometh from a friend. Or a friend's spoiler."],
  ["retort-55", "Spoken like any who hath been promised a refund."],
  ["retort-62", "Two words. Brevity is indeed the soul of wit."],
  ["retort-75", "Nor am I, before my morning coffee."],
  ["retort-83", "Richard's answer to every staff meeting."],
  ["retort-103", "Not the career advice one expects from a boyfriend."],
  ["retort-106", "Mine own phrase for a ruined crossword."],
  ["retort-113", "As is most of my tax return."],
  ["retort-1", "Much like my Mondays: sweet at breakfast, rotten by the second meeting."],
  ["retort-12", "So I tell myself after every haircut."],
  ["retort-20", "Said no one leaving a staff meeting, ever."],
  ["retort-36", "I beware every Monday morning, for similar reasons."],
  ["retort-50", "If we have offended, prithee leave no bad reviews."],
  ["retort-54", "Four hundred years on, and some still need it explained."],
  ["retort-59", "Men were deceivers ever, and forgetters of birthdays."],
  ["retort-78", "So I tell myself of each unwritten essay."],
  ["retort-95", "Hence every Christmas special on the telly."],
  ["retort-109", "As doth the neighbour's dog, nightly."],
  ["retort-119", "Wise counsel in a library, also."],
  ["retort-122", "Mine end in a queue at the motorway services."],
  ["retort-2", "Sunshine and hailstones: a typical English bank holiday."],
  ["retort-7", "Nay, 'tis but a butter knife, and the hour is late."],
  ["retort-8", "So said I of the gravy upon my best ruff. 'Twas not so."],
  ["retort-21", "Like falling for the one team thy father cannot abide."],
  ["retort-25", "Mine own curse upon both my broadband providers."],
  ["retort-27", "Four hundred years on, and still nobody hath answered it."],
  ["retort-30", "Wise words. I lent a man my good quill in 1598 and see it not since."],
  ["retort-34", "A jester of infinite jest, who hath now quite lost his punchline."],
  ["retort-48", "Thus I mutter each time I read the comments section."],
  ["retort-60", "The bold words of a man who hath met no toddlers."],
  ["retort-69", "Then let the band play on, for I am famished."],
  ["retort-101", "Who steals my purse steals mostly receipts."],
  ["retort-120", "Thus I close every Christmas party, at nine sharp."],
  ["retort-9", "Mine is full of open tabs, which is scarce better."],
  ["retort-49", "Thus also my neighbour's chihuahua."],
  ["retort-53", "So I learnt of the shiny 'artisan' sandwich."],
  ["retort-66", "And I, it seemeth, am mostly made of tea."],
  ["retort-74", "Said every teacher on the last day of term."],
  ["retort-82", "So cry I each morning when the school bus is late."],
  ["retort-84", "Thus the maths department, every Friday at four."],
  ["retort-87", "Uneasier still the head that wears a paper one at Christmas."],
  ["retort-102", "Love wisely, and check the facts with Emilia first."],
  ["retort-107", "My answer each time I'm asked when the marking will be done."],
  ["retort-110", "Thus I feel halfway through any flat-pack wardrobe."],
  ["retort-114", "Much like an embarrassing school photograph."],
  ["retort-14", "Aye, and some days the shadow cannot be bothered to walk."],
  ["retort-23", "Advice I give to every pupil running in the corridor."],
  ["retort-24", "As doth every third slice of cake."],
  ["retort-29", "Said the prince who cannot make up his own mind for five acts."],
  ["retort-31", "Saith the man who speaketh ten minutes to say three words."],
  ["retort-43", "Say it thrice and it meaneth the opposite. Try it at parents' evening."],
  ["retort-51", "'Tis the season, friend. The days grow short and the inbox long."],
  ["retort-61", "Save perhaps a warm bath. But a close second, truly."],
  ["retort-64", "Thus said I upon entering the January sales."],
  ["retort-91", "Mine salad days ended when I discovered chips."],
  ["retort-94", "A line so good they made a whole musical of it."],
  ["retort-96", "Some rise by sin, and some by alarm clock; neither gladly."],
  ["retort-124", "Sweet indeed, if adversity bringeth biscuits."],
  ["retort-28", "Something is rotten in the staff-room fridge, likewise."],
  ["retort-39", "I die many times before every dentist appointment."],
  ["retort-42", "Lend, mind thee. Ears are to be returned."],
  ["retort-45", "Nor did the course of any train I ever boarded."],
  ["retort-46", "Which explaineth my choice of doublet."],
  ["retort-56", "Mercy droppeth as gentle rain. Would that my landlord knew it."],
  ["retort-77", "Never hath a bedside candle looked so ominous."],
  ["retort-81", "Mine own discontent arriveth with the January gas bill."],
  ["retort-85", "Saint George, I'm told, is also very big on tea towels."],
  ["retort-93", "Wise counsel for any who approach a teacher before coffee."],
  ["retort-98", "Thus I greet the British summer."],
  ["retort-116", "Every amateur actor ever, angling for a bigger part."],
  ["retort-15", "Two households, both alike in arguing over the remote."],
  ["retort-44", "High praise. Mine epitaph shall read: 'He replied to his emails.'"],
  ["retort-58", "Under mine, a star yawned and turned over."],
  ["retort-63", "The finest song ever writ about a man who is not, in fact, dead."],
  ["retort-67", "Wait till she meeteth the internet."],
  ["retort-68", "Thus also I speak of my sock drawer."],
  ["retort-70", "The motto of all good jesters and most staff rooms."],
  ["retort-100", "A cheering thought for a Monday morning."],
  ["retort-104", "Than are dreamt of in thy homework, too."],
  ["retort-108", "Thus I approach a full inbox."],
  ["retort-117", "The four most thrilling words in courtroom drama."],
  ["retort-118", "True of toothache and of football results alike."],
  ["retort-121", "Full of noises? Try a Year 8 classroom."],
  ["retort-16", "Spoilers in the very first speech! Fie upon me."],
  ["retort-18", "'Wherefore' meaneth 'why', good friend. Nobody listeneth."],
  ["retort-37", "Lean and hungry: myself, an hour before lunch."],
  ["retort-38", "'Twas not Mercury in retrograde that made me late. 'Twas me."],
  ["retort-41", "Thus my household at the arrival of the postman."],
  ["retort-71", "My headphone cables say likewise."],
  ["retort-76", "Green-eyed and hungry, much like my cat."],
  ["retort-80", "Mine own battle cry before the weekly food shop."],
  ["retort-88", "Scepter'd isle, damp isle; both are true."],
  ["retort-99", "So says every pupil ever sent out of a lesson."],
  ["retort-105", "The motto of every school timetable I ever saw."],
  ["retort-111", "A fine chat-up line. Results may vary."],
  ["retort-3", "I too dim the lamps when I raid the biscuit tin at midnight."],
  ["retort-4", "The very strategy of every cat that ever sat upon a keyboard."],
  ["retort-6", "Like leaping for the last train and landing upon thy face."],
  ["retort-17", "'Tis but the neighbour's security lamp again."],
  ["retort-32", "So I tell myself of Mondays. It worketh not."],
  ["retort-33", "As doth any who sweareth they ate not the last biscuit."],
  ["retort-47", "Forty minutes? My parcel hath taken three weeks."],
  ["retort-52", "As can any soul who wanteth the last slice of pie."],
  ["retort-57", "A woman after mine own heart, though she'd scorn the compliment."],
  ["retort-79", "Mine was cast as 'Third Man Waiting for a Bus'."],
  ["retort-86", "Thus I hide from the photocopier whenever it jams."],
  ["retort-97", "Every parent who ever cooked a dinner, nodding."],
  ["retort-112", "And I have written a few, believe me."],
  ["retort-5", "She summoneth spirits. I can scarce summon the will to rise before nine."],
  ["retort-10", "Thus soundeth my kitchen whenever I attempt a risotto."],
  ["retort-11", "My thumbs prick likewise whenever my in-laws approach."],
  ["retort-65", "As any who hath flown a budget airline knoweth."],
  ["retort-72", "My family trees need a whiteboard and a strong cup of tea."],
  ["retort-73", "And some have greatness thrust upon them by a group project."],
  ["retort-89", "Sit upon the ground? At my age I'd never rise again."],
  ["retort-90", "Would that the same were true of my knees."],
  ["retort-92", "My own boat is a pedalo with ideas above its station."],
  ["retort-115", "Three of my best friends, and sometimes all at once."],
  ["retort-123", "Says a character in mine own play. The cheek of it."],
  ["retort-125", "By this reckoning I am exceedingly wise."]
];

/* the instructions, plus the first quote and its retort, to check the voice */
function makeTestClips() { makeClips_(LINES.filter(([k]) => k === 'line-intro-1').concat(LINES.filter(([k]) => /^(quote|retort)-/.test(k)).slice(0, 2))); }
function makeAllClips() { makeClips_(LINES); }
/* just the first reactions and the retorts (about 6,500 characters) */
function makeReactionsAndRetorts() { makeClips_(LINES.filter(([k]) => /^(praise|retort)-/.test(k))); }

function makeClips_(list) {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('ELEVENLABS_KEY');
  const voice = props.getProperty('VOICE_ID') || DEFAULT_VOICE_ID;
  if (!key || !voice) throw new Error('Add ELEVENLABS_KEY in Project Settings → Script properties first.');

  const folder = getFolder_();
  const existing = new Set();
  const files = folder.getFiles();
  while (files.hasNext()) existing.add(files.next().getName());

  const started = Date.now();
  let made = 0, skipped = 0;
  for (const [name, text] of list) {
    const fileName = name + '.mp3';
    if (existing.has(fileName)) { skipped++; continue; }
    if (Date.now() - started > 5 * 60 * 1000) {         // stop safely before the 6-minute limit
      Logger.log('Time nearly up. Made ' + made + ' this run. Run again to continue.');
      return;
    }
    const res = UrlFetchApp.fetch(
      'https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(voice) + '?output_format=mp3_44100_128',
      {
        method: 'post',
        contentType: 'application/json',
        headers: { 'xi-api-key': key, accept: 'audio/mpeg' },
        payload: JSON.stringify({ text: text, model_id: MODEL_ID, voice_settings: VOICE_SETTINGS }),
        muteHttpExceptions: true
      });
    if (res.getResponseCode() !== 200) {
      Logger.log('Failed on ' + fileName + ' (' + res.getResponseCode() + '): ' + res.getContentText().slice(0, 300));
      return;   // stop so a bad key or used-up credits don't repeat 90 times
    }
    folder.createFile(res.getBlob().setName(fileName));
    made++;
    Logger.log('Made ' + fileName + ': ' + text);
    Utilities.sleep(300);
  }
  Logger.log('Done. Made ' + made + ', skipped ' + skipped + ' that already existed.');
}

function getFolder_() {
  if (FOLDER_ID) return DriveApp.getFolderById(FOLDER_ID);
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}
