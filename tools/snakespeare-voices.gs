/**
 * SNAKESPEARE — bulk voice-clip maker (Google Apps Script + ElevenLabs)
 *
 * Makes every line Shakespeare speaks as an MP3 in a Drive folder named "Snakespeare voice".
 *
 * ONE-TIME SETUP
 *  1. In ElevenLabs: Voices → Voice Design. Describe the voice, e.g.
 *       "Elderly West Country English sailor, gravelly and warm, slow and amused, salty sea-dog"
 *     Generate, pick the best preview, save it. Open the saved voice and copy its Voice ID.
 *  2. In ElevenLabs: your profile → API Keys → create a key and copy it.
 *  3. Here in Apps Script: Project Settings (cog) → Script properties → add
 *       ELEVENLABS_KEY = your API key
 *       VOICE_ID       = your voice ID
 *
 * USE
 *  - Run makeTestClips() first: it makes 3 clips so you can check the voice.
 *  - Then run makeAllClips(). Files that already exist are skipped, so if Apps Script stops
 *    at its 6-minute limit, just run it again and it carries on.
 *  - Don't like a clip? Delete it from the Drive folder (or tweak the text below) and run again.
 *  - When done: right-click the Drive folder → Download (gives a zip). Unzip the MP3s into
 *    the game's assets/voice/ folder.
 *
 * COST: about 4,628 characters in total, which is about 4,628 credits on the free plan
 * (10,000 a month).
 */

const FOLDER_NAME = 'Snakespeare voice';
const MODEL_ID = 'eleven_multilingual_v2';
const VOICE_SETTINGS = {
  stability: 0.45,          // lower = more expressive, higher = steadier
  similarity_boost: 0.8,
  style: 0.35,              // a little theatrical flair
  use_speaker_boost: true,
  speed: 0.9                // a touch slower than normal (range 0.7 to 1.2)
};

/* [file name without .mp3, text]. Copied from assets/voice/lines.csv */
const LINES = [
  ["line-welcome-1", "Come, let us begin!"],
  ["line-question-1", "Which play, good friend?"],
  ["line-question-2", "Name the play, if thou canst!"],
  ["line-question-3", "Whence came these words?"],
  ["line-right-1", "Aye, thou hast it!"],
  ["line-right-2", "Well judged, by my troth!"],
  ["line-right-3", "Bravely answered!"],
  ["line-right-4", "Thou art a scholar, sirrah!"],
  ["line-right-5", "Even so! Thy wit is sharp."],
  ["line-right-6", "Right, as sure as Thames is wet!"],
  ["line-wrong-1", "Alack, not that one!"],
  ["line-wrong-2", "Nay, thou art wide of the mark!"],
  ["line-wrong-3", "Fie! A false scent."],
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
  ["retort-13", "Mine own war is with a coffee stain upon my doublet."],
  ["retort-19", "Ask any soul who hath tried to choose a username."],
  ["retort-26", "Love's last word, and the saddest I ever writ. No jest from me."],
  ["retort-35", "The four sweetest words a teacher knoweth."],
  ["retort-40", "The cruellest cut cometh from a friend. Or a friend's spoiler."],
  ["retort-55", "Spoken like any who hath been promised a refund."],
  ["retort-62", "Two words. Brevity is indeed the soul of wit."],
  ["retort-75", "Nor am I, before my morning coffee."],
  ["retort-1", "Much like my Mondays: sweet at breakfast, rotten by the second meeting."],
  ["retort-12", "So I tell myself after every haircut."],
  ["retort-20", "Said no one leaving a staff meeting, ever."],
  ["retort-22", "He said the same of Rosaline but a day ago. Fickle youth!"],
  ["retort-50", "If we have offended, prithee leave no bad reviews."],
  ["retort-54", "A fair point, fairly made. I have no jest for it."],
  ["retort-59", "Men were deceivers ever, and forgetters of birthdays."],
  ["retort-78", "So I tell myself of each unwritten essay."],
  ["retort-2", "Aye, like a sunny bank holiday with a forecast of hail."],
  ["retort-25", "Mine own curse upon both my broadband providers."],
  ["retort-30", "Wise words. I lent a man my good quill in 1598 and see it not since."],
  ["retort-34", "A jester of infinite jest, who hath now quite lost his punchline."],
  ["retort-36", "I beware every Monday morning, for similar reasons."],
  ["retort-48", "On this, Puck and I agree entirely."],
  ["retort-60", "The bold words of a man who hath met no toddlers."],
  ["retort-69", "Then let the band play on, for I am famished."],
  ["retort-7", "Nay, 'tis but a butter knife, and the hour is late."],
  ["retort-8", "So said I of the gravy upon my best ruff. 'Twas not so."],
  ["retort-9", "Mine is full of open tabs, which is scarce better."],
  ["retort-21", "As with cheese, which I love, and what it doeth to my sleep."],
  ["retort-27", "A heavy question, best pondered over tea and with a friend."],
  ["retort-49", "Thus also my neighbour's chihuahua."],
  ["retort-53", "So I learnt of the shiny 'artisan' sandwich."],
  ["retort-66", "And I, it seemeth, am mostly made of tea."],
  ["retort-14", "Aye, and some days the shadow cannot be bothered to walk."],
  ["retort-23", "I take this wisely to heart, and walk slow to every meeting."],
  ["retort-24", "As doth every third slice of cake."],
  ["retort-29", "Harsh words. His mother would have words with him, and rightly."],
  ["retort-43", "Say it thrice and it meaneth the opposite. Try it at parents' evening."],
  ["retort-51", "'Tis the season, friend. The days grow short and the inbox long."],
  ["retort-64", "Thus said I upon entering the January sales."],
  ["retort-74", "Said every teacher on the last day of term."],
  ["retort-28", "Something is rotten in the staff-room fridge, likewise."],
  ["retort-31", "Saith the man who speaketh ten minutes to say three words."],
  ["retort-39", "I die many times before every dentist appointment."],
  ["retort-42", "Lend, mind thee. Ears are to be returned."],
  ["retort-45", "Nor did the course of any train I ever boarded."],
  ["retort-46", "Which explaineth my choice of doublet."],
  ["retort-61", "Save perhaps a warm bath. But a close second, truly."],
  ["retort-77", "The darkest line I ever writ. No jest from me."],
  ["retort-15", "Two households, both alike in arguing over the remote."],
  ["retort-44", "High praise. Mine epitaph shall read: 'He replied to his emails.'"],
  ["retort-56", "Mercy droppeth as gentle rain. Would that my landlord knew it."],
  ["retort-58", "Under mine, a star yawned and turned over."],
  ["retort-63", "A dirge most damp. I hum it in the bath."],
  ["retort-67", "Wait till she meeteth the internet."],
  ["retort-68", "Thus also I speak of my sock drawer."],
  ["retort-70", "The motto of all good jesters and most staff rooms."],
  ["retort-16", "Spoilers in the very first speech! Fie upon me."],
  ["retort-18", "'Wherefore' meaneth 'why', good friend. Nobody listeneth."],
  ["retort-37", "Lean and hungry: myself, an hour before lunch."],
  ["retort-38", "'Twas not Mercury in retrograde that made me late. 'Twas me."],
  ["retort-41", "Thus my household at the arrival of the postman."],
  ["retort-71", "My headphone cables say likewise."],
  ["retort-76", "Green-eyed and hungry, much like my cat."],
  ["retort-80", "Mine own battle cry before the weekly food shop."],
  ["retort-3", "I too dim the lamps when I raid the biscuit tin at midnight."],
  ["retort-6", "Like leaping for the last train and landing upon thy face."],
  ["retort-17", "'Tis but the neighbour's security lamp again."],
  ["retort-32", "So I tell myself of Mondays. It worketh not."],
  ["retort-47", "Forty minutes? My parcel hath taken three weeks."],
  ["retort-52", "As can any soul who wanteth the last slice of pie."],
  ["retort-57", "A woman after mine own heart, though she'd scorn the compliment."],
  ["retort-79", "Mine was cast as 'Third Man Waiting for a Bus'."],
  ["retort-4", "The very strategy of every cat that ever sat upon a keyboard."],
  ["retort-5", "She summoneth spirits. I can scarce summon the will to rise before nine."],
  ["retort-10", "Thus soundeth my kitchen whenever I attempt a risotto."],
  ["retort-11", "My thumbs prick likewise whenever my in-laws approach."],
  ["retort-33", "As doth any who sweareth they ate not the last biscuit."],
  ["retort-65", "As any who hath flown a budget airline knoweth."],
  ["retort-72", "A riddle worthy of a quiz night."],
  ["retort-73", "And some have greatness thrust upon them by a group project."]
];

function makeTestClips() { makeClips_(LINES.slice(0, 3)); }
function makeAllClips() { makeClips_(LINES); }

function makeClips_(list) {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('ELEVENLABS_KEY');
  const voice = props.getProperty('VOICE_ID');
  if (!key || !voice) throw new Error('Add ELEVENLABS_KEY and VOICE_ID in Project Settings → Script properties first.');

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
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}
