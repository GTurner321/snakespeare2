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
 * COST: about 12,408 characters in total (292 clips). The free plan gives about 10,000 credits a month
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
   the first reactions (praise-…), then for each quote (easiest level first) the quote itself and Shakespeare's retort. */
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
  ["quote-13", "Out, damned spot! Out, I say!"],
  ["retort-13", "Mine own war is with a coffee stain upon my doublet."],
  ["quote-19", "What's in a name?"],
  ["retort-19", "Ask any soul who hath tried to choose a username."],
  ["quote-22", "Did my heart love till now?"],
  ["retort-22", "He said the same of Rosaline but a day ago. Fickle youth!"],
  ["quote-26", "Thus with a kiss I die"],
  ["retort-26", "Had he but waited one minute more, I'd have had a comedy."],
  ["quote-35", "The rest is silence"],
  ["retort-35", "The four sweetest words a teacher knoweth."],
  ["quote-40", "Et tu, Brute?"],
  ["retort-40", "The cruellest cut cometh from a friend. Or a friend's spoiler."],
  ["quote-55", "I'll have my bond"],
  ["retort-55", "Spoken like any who hath been promised a refund."],
  ["quote-62", "Kill Claudio"],
  ["retort-62", "Two words. Brevity is indeed the soul of wit."],
  ["quote-75", "I am not what I am"],
  ["retort-75", "Nor am I, before my morning coffee."],
  ["quote-83", "Off with his head!"],
  ["retort-83", "Richard's answer to every staff meeting."],
  ["quote-103", "Get thee to a nunnery"],
  ["retort-103", "Not the career advice one expects from a boyfriend."],
  ["quote-106", "Murder most foul"],
  ["retort-106", "Mine own phrase for a ruined crossword."],
  ["quote-113", "It was Greek to me"],
  ["retort-113", "As is most of my tax return."],
  ["quote-1", "Fair is foul, and foul is fair"],
  ["retort-1", "Much like my Mondays: sweet at breakfast, rotten by the second meeting."],
  ["quote-12", "What's done cannot be undone"],
  ["retort-12", "So I tell myself after every haircut."],
  ["quote-20", "Parting is such sweet sorrow"],
  ["retort-20", "Said no one leaving a staff meeting, ever."],
  ["quote-36", "Beware the ides of March"],
  ["retort-36", "I beware every Monday morning, for similar reasons."],
  ["quote-50", "If we shadows have offended"],
  ["retort-50", "If we have offended, prithee leave no bad reviews."],
  ["quote-54", "If you prick us, do we not bleed?"],
  ["retort-54", "Four hundred years on, and some still need it explained."],
  ["quote-59", "Sigh no more, ladies, sigh no more"],
  ["retort-59", "Men were deceivers ever, and forgetters of birthdays."],
  ["quote-78", "Nothing will come of nothing"],
  ["retort-78", "So I tell myself of each unwritten essay."],
  ["quote-95", "A sad tale's best for winter"],
  ["retort-95", "Hence every Christmas special on the telly."],
  ["quote-109", "Macbeth does murder sleep"],
  ["retort-109", "As doth the neighbour's dog, nightly."],
  ["quote-119", "Speak low, if you speak love"],
  ["retort-119", "Wise counsel in a library, also."],
  ["quote-122", "Journeys end in lovers meeting"],
  ["retort-122", "Mine end in a queue at the motorway services."],
  ["quote-2", "So foul and fair a day I have not seen"],
  ["retort-2", "Sunshine and hailstones: a typical English bank holiday."],
  ["quote-7", "Is this a dagger which I see before me"],
  ["retort-7", "Nay, 'tis but a butter knife, and the hour is late."],
  ["quote-8", "A little water clears us of this deed"],
  ["retort-8", "So said I of the gravy upon my best ruff. 'Twas not so."],
  ["quote-21", "My only love sprung from my only hate!"],
  ["retort-21", "Like falling for the one team thy father cannot abide."],
  ["quote-25", "A plague o' both your houses!"],
  ["retort-25", "Mine own curse upon both my broadband providers."],
  ["quote-27", "To be, or not to be, that is the question"],
  ["retort-27", "Four hundred years on, and still nobody hath answered it."],
  ["quote-30", "Neither a borrower nor a lender be"],
  ["retort-30", "Wise words. I lent a man my good quill in 1598 and see it not since."],
  ["quote-34", "Alas, poor Yorick! I knew him, Horatio"],
  ["retort-34", "A jester of infinite jest, who hath now quite lost his punchline."],
  ["quote-48", "Lord, what fools these mortals be!"],
  ["retort-48", "Thus I mutter each time I read the comments section."],
  ["quote-60", "The world must be peopled!"],
  ["retort-60", "The bold words of a man who hath met no toddlers."],
  ["quote-69", "If music be the food of love, play on"],
  ["retort-69", "Then let the band play on, for I am famished."],
  ["quote-101", "Who steals my purse steals trash"],
  ["retort-101", "Who steals my purse steals mostly receipts."],
  ["quote-120", "Our revels now are ended"],
  ["retort-120", "Thus I close every Christmas party, at nine sharp."],
  ["quote-9", "O, full of scorpions is my mind, dear wife!"],
  ["retort-9", "Mine is full of open tabs, which is scarce better."],
  ["quote-49", "Though she be but little, she is fierce"],
  ["retort-49", "Thus also my neighbour's chihuahua."],
  ["quote-53", "All that glisters is not gold"],
  ["retort-53", "So I learnt of the shiny 'artisan' sandwich."],
  ["quote-66", "We are such stuff As dreams are made on"],
  ["retort-66", "And I, it seemeth, am mostly made of tea."],
  ["quote-74", "I'll be revenged on the whole pack of you!"],
  ["retort-74", "Said every teacher on the last day of term."],
  ["quote-82", "A horse! a horse! my kingdom for a horse!"],
  ["retort-82", "So cry I each morning when the school bus is late."],
  ["quote-84", "We few, we happy few, we band of brothers"],
  ["retort-84", "Thus the maths department, every Friday at four."],
  ["quote-87", "Uneasy lies the head that wears a crown"],
  ["retort-87", "Uneasier still the head that wears a paper one at Christmas."],
  ["quote-102", "One that loved not wisely but too well"],
  ["retort-102", "Love wisely, and check the facts with Emilia first."],
  ["quote-107", "Tomorrow, and tomorrow, and tomorrow"],
  ["retort-107", "My answer each time I'm asked when the marking will be done."],
  ["quote-110", "I am in blood Stepp'd in so far"],
  ["retort-110", "Thus I feel halfway through any flat-pack wardrobe."],
  ["quote-114", "The evil that men do lives after them"],
  ["retort-114", "Much like an embarrassing school photograph."],
  ["quote-14", "Life's but a walking shadow, a poor player"],
  ["retort-14", "Aye, and some days the shadow cannot be bothered to walk."],
  ["quote-23", "Wisely and slow; they stumble that run fast"],
  ["retort-23", "Advice I give to every pupil running in the corridor."],
  ["quote-24", "These violent delights have violent ends"],
  ["retort-24", "As doth every third slice of cake."],
  ["quote-29", "Frailty, thy name is woman!"],
  ["retort-29", "Said the prince who cannot make up his own mind for five acts."],
  ["quote-31", "Brevity is the soul of wit"],
  ["retort-31", "Saith the man who speaketh ten minutes to say three words."],
  ["quote-43", "For Brutus is an honourable man"],
  ["retort-43", "Say it thrice and it meaneth the opposite. Try it at parents' evening."],
  ["quote-51", "In sooth, I know not why I am so sad"],
  ["retort-51", "'Tis the season, friend. The days grow short and the inbox long."],
  ["quote-61", "I do love nothing in the world so well as you"],
  ["retort-61", "Save perhaps a warm bath. But a close second, truly."],
  ["quote-64", "Hell is empty, And all the devils are here"],
  ["retort-64", "Thus said I upon entering the January sales."],
  ["quote-91", "My salad days, When I was green in judgment"],
  ["retort-91", "Mine salad days ended when I discovered chips."],
  ["quote-94", "Kiss me, Kate, we will be married o' Sunday"],
  ["retort-94", "A line so good they made a whole musical of it."],
  ["quote-96", "Some rise by sin, and some by virtue fall"],
  ["retort-96", "Some rise by sin, and some by alarm clock; neither gladly."],
  ["quote-124", "Sweet are the uses of adversity"],
  ["retort-124", "Sweet indeed, if adversity bringeth biscuits."],
  ["quote-28", "Something is rotten in the state of Denmark"],
  ["retort-28", "Something is rotten in the staff-room fridge, likewise."],
  ["quote-39", "Cowards die many times before their deaths"],
  ["retort-39", "I die many times before every dentist appointment."],
  ["quote-42", "Friends, Romans, countrymen, lend me your ears"],
  ["retort-42", "Lend, mind thee. Ears are to be returned."],
  ["quote-45", "The course of true love never did run smooth"],
  ["retort-45", "Nor did the course of any train I ever boarded."],
  ["quote-46", "Love looks not with the eyes, but with the mind"],
  ["retort-46", "Which explaineth my choice of doublet."],
  ["quote-56", "The quality of mercy is not strained"],
  ["retort-56", "Mercy droppeth as gentle rain. Would that my landlord knew it."],
  ["quote-77", "Put out the light, and then put out the light"],
  ["retort-77", "Never hath a bedside candle looked so ominous."],
  ["quote-81", "Now is the winter of our discontent"],
  ["retort-81", "Mine own discontent arriveth with the January gas bill."],
  ["quote-85", "Cry 'God for Harry, England, and Saint George!'"],
  ["retort-85", "Saint George, I'm told, is also very big on tea towels."],
  ["quote-93", "If I be waspish, best beware my sting"],
  ["retort-93", "Wise counsel for any who approach a teacher before coffee."],
  ["quote-98", "Blow, winds, and crack your cheeks! rage! blow!"],
  ["retort-98", "Thus I greet the British summer."],
  ["quote-116", "I will roar you as gently as any sucking dove"],
  ["retort-116", "Every amateur actor ever, angling for a bigger part."],
  ["quote-15", "Two households, both alike in dignity"],
  ["retort-15", "Two households, both alike in arguing over the remote."],
  ["quote-44", "This was the noblest Roman of them all"],
  ["retort-44", "High praise. Mine epitaph shall read: 'He replied to his emails.'"],
  ["quote-58", "There was a star danced, and under that was I born"],
  ["retort-58", "Under mine, a star yawned and turned over."],
  ["quote-63", "Full fathom five thy father lies"],
  ["retort-63", "The finest song ever writ about a man who is not, in fact, dead."],
  ["quote-67", "O brave new world, That has such people in't!"],
  ["retort-67", "Wait till she meeteth the internet."],
  ["quote-68", "This thing of darkness I acknowledge mine"],
  ["retort-68", "Thus also I speak of my sock drawer."],
  ["quote-70", "Better a witty fool than a foolish wit"],
  ["retort-70", "The motto of all good jesters and most staff rooms."],
  ["quote-100", "As flies to wanton boys, are we to the gods"],
  ["retort-100", "A cheering thought for a Monday morning."],
  ["quote-104", "There are more things in heaven and earth, Horatio"],
  ["retort-104", "Than are dreamt of in thy homework, too."],
  ["quote-108", "Screw your courage to the sticking-place"],
  ["retort-108", "Thus I approach a full inbox."],
  ["quote-117", "Tarry a little; there is something else"],
  ["retort-117", "The four most thrilling words in courtroom drama."],
  ["quote-118", "Everyone can master a grief but he that has it"],
  ["retort-118", "True of toothache and of football results alike."],
  ["quote-121", "Be not afeard; the isle is full of noises"],
  ["retort-121", "Full of noises? Try a Year 8 classroom."],
  ["quote-16", "A pair of star-cross'd lovers take their life"],
  ["retort-16", "Spoilers in the very first speech! Fie upon me."],
  ["quote-18", "O Romeo, Romeo, wherefore art thou Romeo?"],
  ["retort-18", "'Wherefore' meaneth 'why', good friend. Nobody listeneth."],
  ["quote-37", "Yond Cassius has a lean and hungry look"],
  ["retort-37", "Lean and hungry: myself, an hour before lunch."],
  ["quote-38", "The fault, dear Brutus, is not in our stars, But in ourselves"],
  ["retort-38", "'Twas not Mercury in retrograde that made me late. 'Twas me."],
  ["quote-41", "Cry havoc, and let slip the dogs of war"],
  ["retort-41", "Thus my household at the arrival of the postman."],
  ["quote-71", "O time, thou must untangle this, not I"],
  ["retort-71", "My headphone cables say likewise."],
  ["quote-76", "O, beware, my lord, of jealousy; It is the green-eyed monster"],
  ["retort-76", "Green-eyed and hungry, much like my cat."],
  ["quote-80", "Once more unto the breach, dear friends, once more"],
  ["retort-80", "Mine own battle cry before the weekly food shop."],
  ["quote-88", "This royal throne of kings, this scepter'd isle"],
  ["retort-88", "Scepter'd isle, damp isle; both are true."],
  ["quote-99", "I am a man More sinned against than sinning"],
  ["retort-99", "So says every pupil ever sent out of a lesson."],
  ["quote-105", "Though this be madness, yet there is method in't"],
  ["retort-105", "The motto of every school timetable I ever saw."],
  ["quote-111", "O, she doth teach the torches to burn bright!"],
  ["retort-111", "A fine chat-up line. Results may vary."],
  ["quote-3", "Stars, hide your fires; Let not light see my black and deep desires"],
  ["retort-3", "I too dim the lamps when I raid the biscuit tin at midnight."],
  ["quote-4", "Look like th' innocent flower, But be the serpent under't"],
  ["retort-4", "The very strategy of every cat that ever sat upon a keyboard."],
  ["quote-6", "Vaulting ambition, which o'erleaps itself"],
  ["retort-6", "Like leaping for the last train and landing upon thy face."],
  ["quote-17", "But soft, what light through yonder window breaks?"],
  ["retort-17", "'Tis but the neighbour's security lamp again."],
  ["quote-32", "There is nothing either good or bad, but thinking makes it so"],
  ["retort-32", "So I tell myself of Mondays. It worketh not."],
  ["quote-33", "The lady doth protest too much, methinks"],
  ["retort-33", "As doth any who sweareth they ate not the last biscuit."],
  ["quote-47", "I'll put a girdle round about the earth In forty minutes"],
  ["retort-47", "Forty minutes? My parcel hath taken three weeks."],
  ["quote-52", "The devil can cite Scripture for his purpose"],
  ["retort-52", "As can any soul who wanteth the last slice of pie."],
  ["quote-57", "I had rather hear my dog bark at a crow than a man swear he loves me"],
  ["retort-57", "A woman after mine own heart, though she'd scorn the compliment."],
  ["quote-79", "All the world's a stage, And all the men and women merely players"],
  ["retort-79", "Mine was cast as 'Third Man Waiting for a Bus'."],
  ["quote-86", "The better part of valour is discretion"],
  ["retort-86", "Thus I hide from the photocopier whenever it jams."],
  ["quote-97", "How sharper than a serpent's tooth it is To have a thankless child!"],
  ["retort-97", "Every parent who ever cooked a dinner, nodding."],
  ["quote-112", "For never was a story of more woe Than this of Juliet and her Romeo"],
  ["retort-112", "And I have written a few, believe me."],
  ["quote-5", "Come, you spirits that tend on mortal thoughts, unsex me here"],
  ["retort-5", "She summoneth spirits. I can scarce summon the will to rise before nine."],
  ["quote-10", "Double, double toil and trouble; Fire burn and cauldron bubble"],
  ["retort-10", "Thus soundeth my kitchen whenever I attempt a risotto."],
  ["quote-11", "By the pricking of my thumbs, Something wicked this way comes"],
  ["retort-11", "My thumbs prick likewise whenever my in-laws approach."],
  ["quote-65", "Misery acquaints a man with strange bedfellows"],
  ["retort-65", "As any who hath flown a budget airline knoweth."],
  ["quote-72", "I am all the daughters of my father's house, And all the brothers too"],
  ["retort-72", "My family trees need a whiteboard and a strong cup of tea."],
  ["quote-73", "Some are born great, some achieve greatness, and some have greatness thrust upon 'em"],
  ["retort-73", "And some have greatness thrust upon them by a group project."],
  ["quote-89", "For God's sake, let us sit upon the ground And tell sad stories of the death of kings"],
  ["retort-89", "Sit upon the ground? At my age I'd never rise again."],
  ["quote-90", "Age cannot wither her, nor custom stale Her infinite variety"],
  ["retort-90", "Would that the same were true of my knees."],
  ["quote-92", "The barge she sat in, like a burnish'd throne, Burn'd on the water"],
  ["retort-92", "My own boat is a pedalo with ideas above its station."],
  ["quote-115", "The lunatic, the lover and the poet Are of imagination all compact"],
  ["retort-115", "Three of my best friends, and sometimes all at once."],
  ["quote-123", "If this were played upon a stage now, I could condemn it as an improbable fiction"],
  ["retort-123", "Says a character in mine own play. The cheek of it."],
  ["quote-125", "The fool doth think he is wise, but the wise man knows himself to be a fool"],
  ["retort-125", "By this reckoning I am exceedingly wise."]
];

/* the instructions, plus the first quote and its retort, to check the voice */
function makeTestClips() { makeClips_(LINES.filter(([k]) => k === 'line-intro-1').concat(LINES.filter(([k]) => /^(quote|retort)-/.test(k)).slice(0, 2))); }
function makeAllClips() { makeClips_(LINES); }
/* just the first reactions and the retorts (about 6,500 characters) */
function makeReactionsAndRetorts() { makeClips_(LINES.filter(([k]) => /^(praise|retort)-/.test(k))); }
/* just the quotes themselves, easiest level first (about 5,100 characters) */
function makeQuotes() { makeClips_(LINES.filter(([k]) => /^quote-/.test(k))); }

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
