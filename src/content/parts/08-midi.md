## 24 ticks to the quarter note

**The short version:** Machines share a beat by counting pulses, and MIDI clock settled on 24 of them per quarter note. Before 1983 Roland, Linn and Oberheim each counted differently, so a drum machine and a sequencer could agree on the tempo and still run at half or double speed. The clock has outlived most of the boxes it was written for, and players still argue about which one should send it.

### What were the first rhythm machines and sequencers?

The Smithsonian calls the Rhythmicon, built by Leon Theremin in New York around 1931, the earliest electronic rhythm machine.[^mid-si-rhythmicon] Composer Henry Cowell asked for it and paid Theremin $200.[^mid-rbma-rhythmicon] Pressing a key let light through holes in a pair of motor-driven discs, and a photoelectric sensor turned the flicker into pulses.[^mid-rbma-rhythmicon] Hold several keys and the rhythms stacked up in the ratios of the overtone series.[^mid-si-rhythmicon] Three were made, and one of them is in the Smithsonian's collection.[^mid-rbma-rhythmicon]

Tape and brushes came next. Harry Chamberlin's Rhythmate, dated 1949, played 14 drum patterns from a one-inch tape loop, and about 10 were built.[^mid-vse-rhythmate] Changing the tape speed changed the tempo.[^mid-scimus] Wurlitzer's SideMan followed around 1959 with a rotating arm that touched contacts on a disc, adjustable from 36 to 195 beats per minute.[^mid-nmc-sideman]

Raymond Scott said he built the first sequencer, and Bob Moog backed him up. In a letter from around the late 1970s Scott claimed the invention for himself, and Moog later told the BBC: "Raymond was the first."[^mid-scott-circle] Both are recollections, decades after the fact.

What Moog remembered seeing, on a mid-1950s visit to Scott's Long Island home, was racks of telephone-company stepping relays wired to switch sounds on and off in rhythm.[^mid-scott-moog] Around 1959 Scott built the smaller Circle Machine: a ring of lamps, each with its own dimmer, and a photocell spinning above them. Brightness set the pitch and rotation speed set the rhythm.[^mid-scott-circle]

Moog's own 960 Sequential Controller carried a clock oscillator on board that topped out just over 400 Hz. One surviving unit has parts dated 1968.[^mid-moog960]

### How do modular synths share a beat?

They pass voltage pulses down a cable, one pulse per step. In Doepfer's A-100 system a gate, trigger or clock is a square-edged signal between 0 and 5 volts, where anything above roughly 3 volts reads as on and anything below 1 volt as off.[^mid-doepfer-tech] A gate stays high for as long as a key is held, while a trigger only needs its rising edge to start something.[^mid-doepfer-tech]

A pulse has no idea what a bar is, which makes the arithmetic refreshingly physical. Doepfer's A-160 clock divider takes one clock in and hands out six slower ones, from half speed down to one sixty-fourth.[^mid-doepfer-a160] Patch the /4 output to a bass drum and the original to a hi-hat, and there is a beat.

Korg's Volca boxes brought the bare pulse back on a 3.5 mm jack. Korg's sync runs at two pulses per quarter note, one for every second 16th-note step.[^mid-sos-outside] The Volca Beats sends up to 5 volts and accepts up to 20.[^mid-volca] Other makers' boxes expect different rates, so a clock divider or multiplier often sits in between.[^mid-sos-outside]

### What is DIN sync, and why couldn't old drum machines talk to each other?

DIN sync is Roland's pre-MIDI clock, a five-pin cable with one wire for start and stop and another for the pulses. Makers counted differently, so it only kept time with gear that used the same rate. The TR-808's spec sheet gives the layout as start/stop on pin 1, ground on pin 2 and clock on pin 3.[^mid-808-spec] Roland gear ran it at 24 pulses per quarter note, with the start/stop line held high for as long as the machine should run.[^mid-ladyada]

Roland's CR-78 had already opened the door. Launched in late 1978 around an NEC microprocessor, it offered a trigger output and a clock input, so it could work with other studio gear.[^mid-cr78] That input wanted pulses of 5 to 15 volts, at least 5 milliseconds wide.[^midx-cr78spec] Zoe Blade's synth notebook, citing Roland's 1980 manual, gives the rate as 12 per quarter note, half of what the TR-808 later used.[^midx-zoe-cr78] The TR-808 had trigger outputs firing 15-volt pulses 20 milliseconds long.[^mid-808-spec] The TR-909 of 1983 was Roland's first drum machine with MIDI.[^mid-909]

The trap is the plug. DIN sync and MIDI use the same five-pin connector and are not compatible, as a 1985 magazine column was already warning.[^mid-emm-kitchen] The Register asked Dave Smith in 2013 whether MIDI's two spare pins had ever been considered for jobs such as DIN sync, power or audio. "There were talks, but nothing serious," he said.[^mid-register]

A quarter note was 24 pulses to a Roland, 48 to a Linn and 96 to an Oberheim.[^mid-emm-kitchen] Plug a Roland MC-202 into a Linn and it ran at twice the speed, while an Oberheim fed by a Linn dawdled at half.[^mid-emm-kitchen]

| Maker | Pulses per quarter note | Where it's stated |
| --- | --- | --- |
| Roland | 24 | Electronics & Music Maker, 1985[^mid-emm-kitchen] |
| Korg drum machines | 48 | Same magazine, one month later[^mid-emm-kms30] |
| Linn | 48 | One Two Testing, 1985[^mid-whenissync] |
| PPG | 64 | One Two Testing, 1985[^mid-whenissync] |
| Oberheim | 96 | One Two Testing, 1985[^mid-whenissync] |
| Fairlight | 192 | One Two Testing, 1985[^mid-whenissync] |

Korg is the awkward one. Electronics & Music Maker listed the company at 24 in January 1985, then in February put its KPR-77, DDM-110 and DDM-220 at 48.[^mid-emm-kitchen][^mid-emm-kms30] A later hobbyist reference puts most Korg gear at 48.[^mid-ladyada] Korg sold the cure as well: the KMS-30 box had a 24/48 switch on each sync socket.[^mid-emm-kms30]

### Who invented MIDI, and when was it first shown?

MIDI came out of a chain of conversations among rivals, with Ikutaro Kakehashi of Roland and Dave Smith of Sequential Circuits at either end. Kakehashi raised the idea of a standard with Tom Oberheim at a Chicago trade show in June 1981, and Oberheim pointed him to Smith.[^mid-midi-ch6] That October Smith and Chet Wood presented a paper on a "Universal Synthesizer Interface" to the Audio Engineering Society.[^mid-midi-ch6]

The early proposal had no beat in it. That October the Japanese companies told Smith it had no clock, no sync and no way to start or stop a sequence, in a response written by Korg's Mieda.[^mid-midi-ch6] In December 1981 Tadao Kikumoto recommended adding tempo, start and stop messages.[^mid-midi-ch6]

The public debut came at the Winter NAMM show of January 21-23, 1983, where a Sequential Prophet-600 was cabled to a Roland Jupiter-6.[^mid-midi-ch6] Smith admitted nobody was sure it would work.[^mid-midi-ch6] The specification was free to use. The aim, Smith told NPR, was something everyone could agree on, and "then we wanted to give it away."[^mid-npr]

### What does a MIDI clock message contain?

Almost nothing. Timing Clock is a single message sent 24 times per quarter note, and the receiver works out the tempo from how fast the messages arrive.[^mid-midi-summary] At 120 beats per minute that means one every 20.8 milliseconds.

Four companions do the steering:[^mid-midi-summary]

| Message | What it tells the receiver |
| --- | --- |
| Start | Play from the top |
| Stop | Stop |
| Continue | Carry on from where it stopped |
| Song Position Pointer | Jump to a point, counted in steps of six clocks |

Six clocks make a 16th note, so a 4/4 bar is 96 clocks or 16 pointer steps.[^mid-lockwood] The clock never says "120 BPM", never names the bar and never mentions the time of day. MIDI Time Code covers that last job. It sends hours, minutes, seconds and frames in quarter-frame pieces, takes two full frames to spell out one position, and knows nothing about tempo.[^mid-sos-mtc] The frame rates behind it have [their own chapter](/timecode/).

### How tight is MIDI clock?

It depends far more on who is sending it than on the format. E-RM, a Berlin company that developed its own hardware clock, ran five-minute tests at 120 beats per minute in 2014 with one copy of Ableton Live following another. The follower's beats wandered across a window more than 10 milliseconds wide.[^mid-erm] With E-RM's clock in charge and a professional MIDI receiver, the spread shrank to about a fifth of a millisecond.[^mid-erm] Those are a maker's figures for its own product.

Independent numbers point the same way. Harvey Mudd College researchers measured MIDI timing on 11 combinations of computer, operating system and interface, and the worst-case jitter on an unloaded machine ran from 2 to 25.4 milliseconds.[^mid-thom] Sound On Sound's August 2026 review of a clock plug-in found beat-to-beat wobble below a microsecond over a five-pin cable. Over USB, in what the reviewer called limited tests, the same plug-in strayed by 1.3 milliseconds on more than half the beats, where Bitwig's own clock did not.[^mid-omniclock]

Jitter is the beat shivering around the right spot. Drift is two free-running clocks sliding apart, and it only gets worse with time. A constant delay is the friendliest fault, because it can be dialed out: Live has a MIDI Clock Sync Delay setting, adjusted by ear until two percussive parts line up.[^mid-live-manual]

Wireless adds its own trouble. A 2019 study clocked a round trip at 29.9 milliseconds over Bluetooth against 4.3 over USB, and the Bluetooth figure varied far more from one trip to the next.[^mid-ble] Each Bluetooth message carries a millisecond timestamp, so a receiver can at least restore the original spacing.[^mid-ble]

Network MIDI 2.0, ratified in November 2024, quotes typical delays under 1 millisecond on Ethernet and under 5 on Wi-Fi. Its first version defines no clock of its own.[^mid-netmidi]

MIDI 2.0 also brought jitter reduction timestamps, an optional system in which the sender stamps messages in units of 1/31,250 of a second and restates its own time at least every 250 milliseconds.[^mid-ump] It repairs uneven arrival and leaves plain lateness alone.[^mid-midi2] Windows 11 gained MIDI 2.0 support in February 2026, with network MIDI still in preview.[^mid-windows] The old clock message is still in the new format.[^mid-ump]

### How did people sync drum machines to tape?

They recorded the clock as sound. Frequency shift keying turned the pulses into two alternating tones, usually printed on the highest-numbered track.[^mid-lockwood] Linn skipped the tones and put its clock straight on the tape, and Oberheim and Roland chose different tones, so their tapes couldn't be swapped.[^mid-whenissync]

Plain FSK had one maddening limit. As Paul White explained in 1989, it told the sequencer how fast to run but never where in the song it was, so every overdub meant rewinding to the start.[^mid-syncexplained] Smart FSK hid Song Position Pointers in the tones so a sequencer could catch up from mid-song, an idea White thought JL Cooper had probably brought out first.[^mid-syncexplained] The tempo was still frozen at the moment of recording.[^mid-ts1]

SMPTE boxes went further by reading absolute position and calculating the beat from it. JL Cooper's PPS-100, reviewed in June 1989 at £565, took timecode in and gave out MIDI clock, song position, MIDI Time Code, DIN sync or raw pulses at 24, 48 or 96 per quarter note.[^mid-pps100] Locking the recorders to each other was [its own headache](https://tape.cold.fyi/).

### What did Roger Linn mean by swing and resolution?

Swing, on Linn's machines, is a delay applied to every second 16th note, given as a percentage. At 50% the notes are even, and at 66% they make a perfect triplet.[^mid-linn1] Resolution decides which settings exist at all. The LM-1 divided a quarter note into 48 parts, which allowed 50, 54, 58, 60, 62, 66, 70 and 75%.[^mid-linn2]

"I discovered both swing and note quantizing by accident," Linn told Attack Magazine.[^mid-linn2] To save expensive memory his prototype stored only 16th notes, so a sloppy performance came back perfectly in time. He decided the bug was a feature and named it timing correct.[^mid-linn2] What listeners do with those few milliseconds is covered in [the body chapter](/body/).

### How is Ableton Link different from MIDI clock?

Link has no leader. Every app on the network shares a tempo, a beat and a position within the bar, and anyone can change the speed for everybody.[^mid-link-doc] "Anyone can join or leave without disrupting the session," Ableton's documentation says.[^mid-link-doc] MIDI clock, by contrast, is one sender and a row of obedient receivers.

It reached the public inside Live 9.6 on February 3, 2016, after a spell in beta and in selected iOS apps.[^mid-link-live][^mid-fact-link] That September Ableton opened the source code, with Reason, Serato DJ and Max the next desktop programs to build it in.[^mid-link-desktop] Newer versions can share start and stop too.[^mid-link-doc]

### Which box should be the master clock?

There is no rule, only a preference: one device sends, everything else listens. Retailer Sweetwater's guide says the computer can drive the hardware or a single instrument can drive the lot, depending on what works.[^mid-sweetwater] The case for dedicated hardware is the jitter figures above. The case for the computer is that the song already lives there.

The words are shifting faster than the habit. In June 2020 Peter Kirn of CDM urged makers to drop "master" and "slave", suggesting leader and follower for clocks, and noted that Ableton and Propellerhead had already begun moving away from them.[^mid-cdm-terms] Eight days later he had come round to plain "in" and "out", joking that "leader" is best not translated into German, and reported that Sequential had put the pair in its firmware.[^mid-cdm-inout] That September the MIDI Manufacturers Association said it was removing some "culturally insensitive language" from older MIDI specifications, without naming the words.[^midx-mma] Live's current manual calls the sender a host and the receiver a sync device.[^mid-live-manual]

