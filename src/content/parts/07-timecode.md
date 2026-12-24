## 01:00:00:00

**The short version:** Timecode gives every frame of picture its own address in hours, minutes, seconds and frames, so any machine can find the same instant. It began as a way to edit videotape in 1967 and became a US standard in 1975. It says where you are but not how fast to run, which is why sets also use genlock and studios use word clock.

### What is timecode, and how do you read it?

Timecode is a label for one frame, written hours:minutes:seconds:frames.[^tim-rode] So 01:08:59:12 is hour one, minute eight, second 59, frame 12. The first three fields run like a 24-hour clock, and the last one depends on the frame rate: 0 to 23 at 24 frames per second, 0 to 24 at 25, and 0 to 29 at 30.[^tim-itu780]

Two writers for Frame.io put the catch in seven words: "An address. A label. Not actual time."[^tim-frameio] A frame at 24 per second lasts nearly 42 milliseconds, and at 48 kHz it spans 2,000 audio samples.[^tim-frameio] Timecode will get you to the right frame, but it can't tell you which part of that frame the snare landed in.

It also says nothing about music. A bar of 4/4 has no fixed length in timecode, because the code runs on seconds whatever the tempo.[^tim-sosmtc] Counting beats down a cable is [MIDI clock's job](/midi/).

### How did film crews stay in sync before timecode?

They hit two sticks together. The clapperboard gives the editor one frame where the sticks meet and one bang on the soundtrack, and you line up the two. Australia's National Film and Sound Archive credits the Melbourne filmmaker F. W. Thring with inventing it.[^tim-nfsa]

Film stock carries its own addresses. Kodak prints a number along the edge every half foot, with a dot to show exactly which frame it belongs to.[^tim-kodak] KeyKode is the same number as a barcode, so a machine can read it.[^tim-kodak]

The clap only fixes the start. Holding a tape recorder to a camera for a whole take needed pilot tone: a 50 or 60 Hz signal from the camera, recorded on the same tape as the sound.[^tim-hess] On playback the tone showed whether the tape was running fast or slow. Audio restorer Richard Hess credits Josef Schurer at Bavarian radio in 1953.[^tim-hess] A sound mixers' union tribute dates the technology to 1952, at Telefunken and German television.[^tim-local695]

Stefan Kudelski's Nagra III made it portable. It weighed 11 pounds and ran on 12 D cells.[^tim-mix] His Neopilot version recorded the tone as two narrow tracks, out of phase with each other,[^tim-local695] so an ordinary playback head canceled it.[^tim-redshark] Karl Schwartz had described the same trick in a German patent filed in July 1956.[^timx-schwartz] Kudelski's own company dates the Nagra III to 1957,[^timx-nagra] while the Museum of Magnetic Sound Recording says 1958 and has the first Neopilot machines sold in 1962.[^timx-momsr] Mix puts Neopilot a year later.[^tim-mix]

Then the cable went. A quartz crystal in the camera held it to 24 or 25 frames per second,[^tim-redshark] and a matching crystal in the recorder did the same for the sound.[^tim-hess]

### Who invented timecode?

EECO, a California company, came up with the version most histories start from, in 1967. It borrowed from a NASA method for lining up Apollo telemetry tapes and used it to number video frames for electronic editing.[^tim-huntington] Rivals brought out codes of their own that didn't talk to one another, and in 1969 the Society of Motion Picture and Television Engineers (SMPTE) formed a committee to fix that.[^tim-huntington]

A proposal appeared in the society's journal in March 1970, and the American National Standards Institute approved it on April 2, 1975.[^tim-bridge] SMPTE gives 1975 as the year of first adoption too, and the code lives on as ST 12-1.[^tim-tlx]

There's a Canadian claim as well. Hess says the version that became the standard was Leo O'Donnell's, from the National Film Board, one of three codes alongside EECO's and one from Siemens.[^tim-hess] Richard Wirth's history for ProVideo Coalition says the code SMPTE proposed was mostly EECO's, with minor changes.[^timx-wirth]

O'Donnell's paperwork is about film. A US patent granted in January 1975 puts a time code along the edge of the film and the same code on the sound tape,[^timx-odonnell] and a second, that April, marks the first frame of each shot.[^tim-patent] Around the turn of 1976 the magazine Cinema Canada described the Board's system as a replacement for the slate, still being developed. The US standard for videotape code, it noted, had been published the previous July.[^timx-cinecan]

### What does timecode sound like?

Like a fax machine that won't hang up. The Audiovisual Artifact Atlas compares it to "a fax machine or dial-up modem."[^tim-avaa] That's linear timecode, or LTC, which is built to be recorded on an audio track.

Every frame gets an 80-bit word.[^tim-itu780] At 30 frames per second that makes 2,400 bits a second, with a zero heard as 1.2 kHz and a one as 2.4 kHz.[^tim-rees] Anyone who has had it leak into their headphones can hum both.

LTC needs moving tape, so a paused machine loses its place. Vertical interval timecode, VITC, hides the address in lines of the picture signal that never reach the screen, where it can be read at a crawl or a standstill.[^tim-prodexp]

### Why is video 29.97, and what does drop-frame drop?

Color television did it. American black-and-white TV ran at 30 frames a second.[^tim-sfu] Adding a color signal next to the sound carrier at 4.5 MHz made a visible interference pattern at about 920 kHz, and RCA's engineers chose to lower the color frequency by 0.1 percent rather than ask to move the sound.[^tim-hoffner] The picture rate was tied to it and came down too, from 60 fields a second to 59.94.[^tim-hoffner] Hence a frame rate of 30 divided by 1.001,[^tim-itu780] or 30000/1001, which everybody calls 29.97.

Drop-frame drops numbers, and no picture is lost. Imagine someone counting frames out loud and calling every 30th one a second. The video only hands over about 29.97 a second, so each of those counted seconds lasts a hair too long. After a real hour 107,892 frames have gone by, and the counter needed 108,000. That's 108 short, or 3.6 seconds,[^tim-sfu] and the display says 00:59:56:12.[^tim-evertz] For a network selling 30-second ads, that's a problem.

The fix is to skip ahead by 108 labels an hour. The count leaves out two of them, 00 and 01, at the start of every minute except minutes 00, 10, 20, 30, 40 and 50.[^tim-itu780] So 11:41:59:29 is followed directly by 11:42:00:02.[^tim-rees] The sum works out like this:

| Step | Frames |
|---|---|
| Two labels skipped in each of 60 minutes | 120 |
| Less the six minutes that are left alone | 12 |
| Labels skipped per hour | 108[^tim-evertz] |

They go in pairs because color video repeated over two frames, and dropping one would have upset the pattern.[^tim-watkinson] Even then the count is out by about 86 milliseconds a day, or 2.59 frames.[^tim-defilippis] At 24, 25 or a true 30 there is nothing to correct, and the standard says to count normally.[^tim-2059-1]

### Why does timecode start at one hour?

Because on a tape, zero left no room for anything before it. A reel needed color bars and tone ahead of the program ([test cards](https://testcard.cold.fyi/) have a story of their own), and a simple reader couldn't work out that hour 23 came before hour zero.[^tim-jordan] So tapes started at 00:58:30:00 and the show began at 1:00:00:00.[^tim-jordan] Film people sometimes used the hour as a reel number.[^tim-frameio]

The habit outlasted the tape. Australia's Network Ten asks for first picture at 01:00:00:00 in its 2026 delivery specs.[^tim-ten] In the UK, Clearcast wants commercials to start at 10:00:00:00.[^tim-clearcast]

### How do cameras and sound recorders stay together on set?

One box gives everybody the time, and then they're trusted to keep it. That's a jam sync: you briefly feed timecode to a camera so its clock matches, then unplug.[^tim-rode] Røde suggests doing it again every few hours, and after a camera has been switched off and on.[^tim-rode]

Small boxes that ride on each camera hold the line better. Tentacle's manual quotes less than one frame of drift in 24 hours for the Sync E, and up to 50 hours on a charge.[^tim-tentacle] Ambient says its first Lockit went on a set in 1992, and that the current boxes can keep correcting each other by radio.[^tim-ambient] A camera with no timecode socket gets the code as noise on an audio track, and software turns it back into numbers later.[^tim-tentacle]

Phones joined in. In October 2018 one UltraSync Blue could sync up to four iPhones over Bluetooth, writing the code into the files.[^tim-ultrasync] In September 2025 Blackmagic announced a dock with proper timecode and genlock sockets for an iPhone.[^tim-newsshooter]

And someone still claps the sticks. It costs nothing, and you can see it.

### What's the difference between timecode, genlock and word clock?

Timecode says which frame this is, genlock says when each frame begins, and word clock does the same for audio samples.

| Signal | What it tells a machine | What goes wrong without it |
|---|---|---|
| Timecode | The label on this frame[^tim-rapp] | You line up takes by eye and ear |
| Genlock | When to start each frame[^tim-rapp] | Labels match at the start, then picture and sound slide apart over a long take[^tim-rapp] |
| Word clock | How many samples to play each second[^tim-sosclock] | "Digital clicks and splats"[^tim-sosclock] |

The usual surprise is that a rolling camera stops listening. Once it is recording, says sound recordist Henri Rapp, it ignores the timecode coming in and runs on its own clock.[^tim-rapp] He puts the trouble at takes of about 30 minutes and up.[^tim-rapp] For a two-minute scene, who cares. For a two-hour concert, bring genlock.

### What do editors, subtitlers and replay crews use it for?

They use it to point at a moment without describing it. Burned-in timecode prints the numbers on the picture, so two people on different continents can both say 01:14:22:08 and mean the same frame. Audio writer David Mellor likes it because the numbers can't slip: if a computer drops a frame, the next one still shows its true label.[^tim-mellor]

Sport got by without it at first. For the first televised instant replay, at the Army-Navy game on December 7, 1963,[^tim-npr] director Tony Verna put beeps on the tape as a cue point, because re-racking a tape took eight to ten minutes.[^tim-dga] By 2002 an EVS replay operator could mark timecode cue points while the same machine went on recording.[^tim-evs]

Dubbing has its own answer. At Titrafilm, a studio outside Paris, the actors follow a "rhythmo band," a script that runs in sync and marks the exact point where each phrase should be spoken.[^tim-monocle] Live subtitling has moved on altogether: the European Broadcasting Union's 2017 format for it rules out SMPTE timecode and runs on media time or a clock instead.[^tim-ebutt]

Lips are the hardest test. International TV guidance says viewers begin to notice when sound is about 45 milliseconds early or 125 late.[^tim-itu1359]

### What happens at midnight, and what comes next?

The count rolls from 23:59:59 back to zero, and anything that sorts by timecode may put the end before the beginning.[^tim-frameio] Drop-frame clocks also need a daily jam, a reset that clears the day's leftover error. SMPTE's standard says it usually happens in the early hours of the morning.[^tim-2059-2] A recording that runs through it can show a jump.[^tim-defilippis]

Newer TV plants take their time from the network. Precision Time Protocol (PTP) carries it, and SMPTE ST 2059 works out every video signal and timecode from a single starting point: midnight on January 1, 1970, in atomic time.[^tim-2059-1] Atomic time has no leap seconds, so nothing stumbles when one is added.[^tim-simpson] Where local time is on show, the extra second waits for the daily jam.[^tim-2059-1] The question has an expiry date, since governments voted in 2022 to stop adding leap seconds by 2035.[^tim-sciam]

Timecode itself has an heir. The extensible time label, TLX, goes back to a task force set up in 2007 by people from SMPTE and the European Broadcasting Union.[^tim-bridge] Its first part, SMPTE ST 2120-1, was approved on March 10, 2026.[^tim-tlx] It can give every frame a label that is unique in the world,[^tim-tlx] where today's code repeats every 24 hours.[^tim-frameio] Two more parts, on the items a label can hold and on profiles for using it,[^tim-tlxsub] have been through public review.[^timx-drafts] As of December 2026 only the first is on SMPTE's list of published documents.[^timx-updated] Until the rest arrive, hour one it is.
