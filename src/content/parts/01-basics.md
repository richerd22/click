## Everybody on one

**The short version:** "The click" is any steady signal that people or machines agree to follow. Some signals say how fast the music is going, others say exactly where in it everyone is, and mixing up the two causes much of the confusion. No two clocks run at quite the same speed, so the job is deciding which one is in charge.

### What does "the click" mean?

It depends on who's wearing the headphones. A drummer hears a metronome in one ear. In a studio session it's a track that plays the project's tempo to everyone while they record and edit.[^met-avid-click] On stage it can share a feed with spoken cues: a 2017 account of one production rig describes clips sent to the band's monitors for "count-offs, countdowns, click tracks, and the like."[^met-psw]

A film editor may never hear it. For an editor the beat is a set of lines on a timeline: Final Cut Pro's Beat Detection studies a music clip, draws a grid of song parts, bars and beats, and lets cuts snap to it.[^met-apple] The sums are friendly at round numbers. At 120 beats per minute a beat lasts half a second, which is 12 frames of 24 fps film. At 125 it's 11.52 frames, and somebody has to round.

A DJ sees it too. In Serato's software, pressing Sync on a deck lines up that track's beatgrid, tempo and bar position with any other deck in Sync mode.[^met-serato] The DJ's click is the kick drum of the other record, and [the button has its own arguments](/dj/).

A lighting programmer often works from a number instead of a beat. Phil Gilbert, who programmed a touring ice show, explained in 2008 that timecode let him pin a lighting cue to an exact moment in the audio.[^met-plsn] He nudged many cues by hand until they landed within a single frame of a note or a cymbal crash.[^met-plsn] To him, bar 33 is an address like 00:01:04:12.

So four people can say "it's on the click" and mean a sound, a grid, another record and a street address.

### What is the difference between a beat, a tempo, a clock and a position?

A beat is one event, a tempo is how often beats come, a clock is the thing producing them, and a position is where you are in the piece. Only the last one can rescue somebody who's lost.

| | How fast? | Where are we? |
| --- | --- | --- |
| **What it tells you** | The rate: so many beats per minute | The place: this frame, this bar |
| **Everyday version** | Footsteps | House numbers |
| **Example signal** | MIDI clock, sent 24 times per quarter note[^met-midi-rt] | SMPTE timecode, an hour:minute:second:frame label on every frame[^met-smpte] |
| **Join halfway through** | You can match the speed but not the place, because plain MIDI clock carries no position[^met-sos-mtc] | You can find your place once a full address has arrived |
| **What it doesn't know** | Which bar this is | How fast the song is, since MIDI timecode takes no notice of musical tempo[^met-sos-mtc] |

Peter Ward put the same split in video terms in 2014. Sync is "like a beat that calls out" each time a field arrives, while "timecode indexes each frame."[^met-bh] Cameras that share one and lack the other can be perfectly in step and impossible to line up afterward, or neatly numbered and slowly sliding apart.

There's a third idea, phase, which is about landing together. Two drummers can both play 120 and still flam all night if one started a hair later. Ableton Link treats it as a separate thing to agree on: each app names a length in beats, and apps that name the same length line up on it.[^met-link] One app's beat 1 may be another's beat 3 and the kicks still coincide.[^met-link]

### Which tool does which job?

Metronomes and MIDI clock set a speed, timecode gives an address, and network clocks give a building full of machines the same time of day. Some newer systems do two jobs at once.

| Tool | Carries | Its numbers | Who leans on it |
| --- | --- | --- | --- |
| [Metronome](/metronome/) | Tempo, as a sound or a swing | 40 to 208 beats per minute on the classic scale[^met-codm] | One person practicing |
| [Click track](/studio/) | Tempo, as audio, along with the song's meter[^met-avid-click] | Whatever the session is set to | Everyone recording to the same project |
| [MIDI clock](/midi/) | A pulse, with separate start, continue and stop messages[^met-midi-rt] | 24 per quarter note[^met-midi-rt] | Drum machines, sequencers, effects |
| [SMPTE timecode](/timecode/) | Position | 23.98 to 60 frames per second, and 72 to 120 under a later part, ST 12-3[^met-smpte] | Cameras, recorders, editing |
| MIDI timecode | Position | Four messages per frame, and two frames to spell out a full address[^met-sos-mtc] | Studio gear and show control |
| Ableton Link | Tempo, beat and phase, plus start and stop from version 3[^met-link] | Whichever tempo was proposed last[^met-link] | Apps and laptops on one network |
| Precision Time Protocol | Time of day | Three editions so far: 2002, 2008 and 2019[^met-ptp] | Audio and video gear on Ethernet |

Precision Time Protocol exists because ordinary internet time is only good to within a few milliseconds.[^met-ptp] PTP does far better by having the network hardware itself stamp each packet as it enters and leaves.[^met-ptp] That's a clock for machines. Nobody dances to it.

Link is unusual because nobody is in charge. Each participant takes up whichever tempo was proposed last, and "no single participant is responsible for maintaining the shared session tempo."[^met-link] Anyone who has shared a van stereo knows how that can go.

[[MODULE:signals]]

### Can a show run on more than one of these at once?

Yes, and plenty do. The rig in that 2017 account sent clicks and count-offs to the musicians while timecode kept Pro Tools, the lighting console and the video content together.[^met-psw] People got a beat, machines got an address.

The grandMA3 lighting console is built for the arrangement. Its timecode shows can fire events and move faders against a timed recording, following either the desk's own counter or one of 16 slots that can listen to SMPTE audio, MIDI timecode or Art-Net timecode.[^met-ma3] The console never needs to know the tempo. If the band's click and the timecode come off the same playback, they stay married, and [the rest of the rig follows](/show/).

Trouble starts when they come from different boxes.

### What happens when two clocks disagree?

They drift: a gap too small to hear grows until somebody hears it. Every clock runs slightly fast or slow, and small errors add up in one direction.

Take two metronomes that each promise accuracy within 0.1 percent, the figure Boss publishes for its DB-90.[^met-db90] Set both to 120 and start them together. In the worst case one runs 0.1 percent fast, at 120.12, and the other 0.1 percent slow, at 119.88. At 120 a beat lasts 500 milliseconds.

| Time since the start | How far apart they are | In beats |
| --- | --- | --- |
| 15 seconds | 30 milliseconds | 0.06 |
| 1 minute | 120 milliseconds | 0.24 |
| 4 minutes | 480 milliseconds | 0.96 |

By the end of one pop song they're almost a full beat apart, and both are within spec. Neither box is broken. They were simply never introduced.

Cameras have the same problem at a smaller scale. Ward warned that with cheap quartz clocks, timecode can slip by a video field in as little as 30 minutes.[^met-bh] Tentacle Sync rates its Sync E at 0.2 parts per million, under one frame in 24 hours.[^met-tentacle] The arithmetic agrees: 0.2 millionths of a day is about 17 milliseconds, less than half a frame at 25 fps.

There are two cures. Buy better clocks and set them together, which delays the problem past the end of the day. Or pick one clock and make everything else follow it, which turns a timing question into [a question about who's boss](/midi/).

### How late is too late?

Somewhere between about 1 and 125 milliseconds, depending on whether you're singing, clapping or watching television. There isn't one threshold, because each job asks a different question.

| Situation | What was measured | Result |
| --- | --- | --- |
| Lip sync on television | When viewers start to notice, averaged from tests in Japan, Switzerland and Australia for a 1998 international broadcasting recommendation[^met-itu] | About 45 ms if the sound is early, 125 ms if it's late |
| Lip sync, still acceptable | The same document's outer limits[^met-itu] | About 90 ms early, 185 ms late |
| Hearing yourself in monitors | Latency that performers found acceptable, in a 2007 listening test[^met-lester] | From 42 ms down to possibly under 1.4 ms, depending on the instrument and the monitors |
| Noticing a key respond late | 34 people aged 19 to 29, none of them professional musicians, in 2024[^met-jnd] | 49 ms of added delay on average, starting from none |
| Trios playing together | How widely the gaps between players' note starts varied (a standard deviation), published in 1978[^met-rasch] | 30 ms for a recorder trio, 37 and 49 ms for strings |

The lopsided television numbers make sense outdoors. Light arrives before sound, so a late thump is something everyone has heard from across a field. A voice that beats the lips doesn't happen in nature.

Monitoring is the strict one. How much delay a performer will take depends on the instrument and the setup, and wedges on the floor were more forgiving than in-ears.[^met-lester] That's part of why [stage engineers fuss over it](/stage/).

Musical ears are pickier. In the 2024 test, people with higher musical sophistication scores tended to pick up smaller delays.[^met-jnd]

### How far apart can two people stand and still play in time?

A few meters is comfortable, and around 15 meters the air is already adding 45 milliseconds.[^met-chafe] Sound covers about a meter in three milliseconds, so distance and delay are the same problem.[^met-chafe]

Researchers at Stanford and Belfast tested it by putting pairs in separate rooms, with headphones and no view of each other, and having them clap a rhythm together while the delay between them was changed.[^met-chafe] An earlier write-up of the work, covering 16 usable sessions, found the steadiest clapping at delays of roughly 9 to 20 milliseconds.[^met-chafe09] Beyond that the pairs slowed down, each waiting for a clap that was already late. With almost no delay they tended to get ahead of themselves.[^met-chafe09]

A little air between people seems to help. [Bodies are strange about time](/body/).

### Where does the term "click track" come from?

The second word is studio language and the first is older than any studio. Merriam-Webster dates the noun "click," a slight sharp noise, to 1611 and calls it probably imitative: the word sounds like the thing.[^met-mw] Oxford's learner's dictionary says imitative too.[^met-oald]

The two words together have a plain job description. *Sound On Sound*'s glossary calls a click track "an audible metronome pulse which assists musicians in playing in time."[^metx-sos-gloss] Musicians weren't the first customers, though: [film got there before the pop studio](/studio/), and more than one name is attached to the first one.

### What is a count-in, and why do bands need one?

A count-in is a bar or two of beats before the music, giving everyone the speed and the meter before the first note. It can come from a conductor, a bandleader or a click track.[^met-sweetwater] In 4/4 it's normally spoken.[^met-sweetwater] It does the job the click can't do for itself, which is to say which click is one.

Orchestras often skip the counting, since players come in on the conductor's downbeat.[^met-sweetwater] A stick in the air works as well as a voice if everyone is looking.

Software copied the habit. Pro Tools has a Countoff that gives a set number of beats before recording starts, "letting you prepare for recording start."[^met-avid-count] It's the politest thing a computer does all day.

It works like [any other countdown](https://countdown.cold.fyi/), except that it goes up, and everybody comes in on one.
