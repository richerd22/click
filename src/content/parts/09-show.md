## Who follows whom

**The short version:** Lights, video and effects follow a show in one of three ways: a person calls the cue, a hand presses the button, or a machine reads timecode and does it for them. Plenty of shows mix them. Anything that can hurt someone keeps a trained operator with a way to stop it, whatever the clock says.

### How do lights, video and effects follow a show?

By voice, by hand or by timecode. In a theater a stage manager says "go" and somebody presses a button. At a concert the lighting operator often skips the voice and plays the desk along with the band, which the trade calls busking: "simply the act of live lighting playback to music," in programmer Brad Schiller's words.[^tim-genre] On a timecoded show the playback computer sends the time to the lighting desk, and each cue fires when its number comes up.[^tim-namm]

The numbers show the range. Programmer Chris Lose pressed the button for 600 cues a night on a Fleetwood Mac tour. When he filled in on Mötley Crüe, timecode fired 97 percent of the cues, which left him with four buttons, two faders and the followspots to call.[^tim-lose]

Timecode usually rides on the same system as the [click in the band's ears](/stage/), and [reading the numbers](/timecode/) is a chapter of its own.

### What does a stage manager's "go" do?

It is the trigger, and nothing happens before it. A warning comes first if a crew member has been idle for a few pages. "Stand by" means the cue is about to be called. Then "go" lands on one exact word or action.[^tim-boltz] If two things happen together they're called as one: "Light 15 and Sound D ... GO."[^tim-boltz]

One press can set off several departments. On the 2012 Broadway play Magic/Bird, video designer Daniel Brodie described the usual chain: the lighting desk sends its cue number to the video server, which responds to the ones it cares about.[^tim-magicbird] Sometimes the lighting team writes a dummy cue that changes no lights at all, just to nudge the video.[^tim-magicbird]

### What is actually sent down the cable?

Either a running clock or an instruction. A clock says what time it is and lets the receiver decide. An instruction says "do cue 12" and is gone.

| Signal | What it says | Where it turns up |
|---|---|---|
| LTC | The time, every frame, as audio | Lighting desks,[^tim-maext] video servers,[^tim-resolume] firing systems[^tim-finale3d] |
| MIDI Time Code | The same time, [in pieces, over MIDI](/midi/) | Desks such as ETC's Eos, which takes up to 32 sources of it[^tim-eos] |
| ArtTimeCode | The time over a lighting network, at 24, 25, 29.97 or 30 frames[^tim-artnet] | grandMA3 reads it but can't generate it[^tim-maext] |
| MIDI Show Control | "GO, STOP or RESUME"[^tim-msc] | Lighting desk to video server;[^tim-magicbird] a standard since summer 1991[^tim-mschist] |
| Open Sound Control | A named message, or a bundle of them stamped with the exact time to act[^tim-osc] | Software, custom rigs |

Theme park engineers like the last idea. Scott Harkless of Alcorn McBride contrasts a bare "GO" with "EVERYBODY GO AT EXACTLY 01:02:03.456," sent early so that a slow network doesn't matter.[^tim-inpark]

### What do lighting desks and video servers do with timecode?

They chase it. If the code jumps to the second chorus, the desk or server jumps there too. A grandMA3 desk on version 2.2 software can listen to eight external timecodes at once,[^tim-maslots] and the 2.5 manual allows up to 16 in parallel over Art-Net.[^tim-maext] Resolume Arena takes two and moves its video playhead to match, and its makers warn that a jump once every second usually means somebody picked the wrong frame rate.[^tim-resolume]

The accuracy is the attraction. The touring ice show in [the basics](/basics/) had well over 1,000 cues, many of them set to the exact frame.[^tim-gilbert]

### Do lighting designers prefer timecode or their own hands?

It depends on the band, and plenty of them use both. Lose has heard timecode called "the auto tune of lighting designers - a lazy choice." Others, he says, see it as freeing the operator from pressing "go" for every cue.[^tim-lose] Michael Fullman, who builds shows for touring artists, loves the accuracy and calls it "very unforgiving" the moment you rearrange the set.[^tim-fullman]

Ed Warren works both ways and doesn't pick a side. His Interpol songs are programmed one by one and triggered by hand, while a pop act like the Sugababes gets full sync.[^tim-rockol]

Chris Kuroda has lived at both ends. He describes Phish as "a fly-by-the-seat-of-your-pants, no set list, 400 possible song thing." Justin Bieber's Believe tour was 2,736 lighting cues, always in the same order.[^tim-kuroda] With Phish he can't wait to hear the change before he moves. "I need to execute the lighting cue anticipating what's going to happen," he told the New York Times.[^tim-phishnyt]

There's a middle road. Andrew Stone described a church production where only two numbers ran strictly to timecode, but the clock was on the lighting operator's desk for every song, so cues could be fired by hand against it.[^tim-stone]

### How do you follow a DJ who might play anything?

You prepare looks and leave the order open. When Skrillex, Fred again.. and Four Tet played Madison Square Garden, Warren had no timecode, no cue list and no set list. He built his colors and movements in advance, stood beside the DJs so they could signal a drop, and improvised the rest.[^tim-warren]

Afrojack's lighting designer Bas Scheij and video operator Angelo Isenia do it by talking over intercom all night. The DJ "sometimes plays new tracks without telling us beforehand!" says Scheij.[^tim-afrojack] On Skrillex's shows, said Cory FitzGerald of Seven Design Works, the team of operators "works like a band of musicians themselves."[^tim-grammy]

Other dance shows are locked down. Armin van Buuren's six-hour Armin Only - Intense had 25 timecoded tracks, including live performers and dancers.[^tim-armin] Decks can also tell the lighting desk which track is playing and where it has got to, which is [the DJ chapter's story](/dj/).

### How is a timecoded show made before the trucks arrive?

In a room with no lights in it. The stage is drawn in 3D software, the song is played with its timecode, and the programmer writes cues against the picture. For the Armin tour that meant 388 moving lights and 67 strobes, programmed in the studio before rehearsals began.[^tim-armin] Billie Eilish's 2022 tour got a head start the same way.[^tim-eilish]

Lighting director Ben Factor works for Umphrey's McGee, an improvising band that doesn't play to a click, so timecode is normally no use to him. For one new song in odd meters he programmed it in a visualizer the week before, and it became the first use of timecode at one of the band's shows.[^tim-namm]

Regional theater often doesn't have the time. "Something that I don't get to do a lot is time code," lighting designer Clifford Spulock said in 2025.[^tim-spulock]

### Are fireworks, drones and lifts fired by timecode?

Some are, with a trained person who can stop them. [Fireworks displays](https://finale.cold.fyi/) can carry the code as one audio channel next to the music, and the firing system reads it.[^tim-finale3d] A combined show can feed the same code to the fireworks and to the drones' ground station.[^tim-sph]

The clock never has the final say. One firing controller's manual says, in capitals, that without its hand-held interlock closed it can't send a fire command at all, and that the stop key stops firing.[^tim-pyrodigital] Another maker's version is a trigger the operator holds down for the whole display: "If that trigger is released, the show is stopped."[^tim-cobra] Ontario's guidelines for live performance want the pyrotechnician to have a clear view, or an assistant who does, and "the final authority to abort any effect."[^tim-ontario]

Drone shows have a remote pilot in charge. One 2026 waiver from the US Federal Aviation Administration also calls for a second certificated pilot and an observer for every 500 aircraft. If five or more start misbehaving, the pilot holds the show and lands them.[^tim-faa]

Stage builder TAIT puts dead-man switches on lifts that carry people, which move only while a technician holds the switch down.[^tim-machinedesign] US laser shows need trained operators under Food and Drug Administration rules. The agency's reporting form asks whether a control within reach can end the beam at once, and a scanning safeguard is required whenever a show scans the audience.[^timx-fda] If the output turns unsafe, says laser designer Corbin Sharpe of his tour's safety system, "it'll cut the laser output immediately."[^tim-sharpe] ETC won't even supply lighting-desk profiles for pyrotechnics, the stronger laser classes or winches.[^tim-etcsafe]

### What runs fountains, theme parks, museums and opening ceremonies?

Mostly show control: one system that tells all the others where the show has got to. At the Bellagio in Las Vegas a show computer directs the jets and robotic nozzles "like a stage manager," and a second computer that looks after the water can overrule it.[^tim-ieee] By about their 20th year the fountains had run more than 240,000 shows, minus some nights lost to high wind.[^tim-lvrj]

Disney's World of Color, opened in California in 2010, has nearly 1,200 fountains. "We felt that the fountains were very much like a moving light," said Bill Slusser, one of the show's technical directors, so they went on lighting desks. A stage manager calls it from a booth under a bridge.[^tim-woc]

Theme park shows commonly run at 30 frames per second, with the show's zero set at hour one so that slow machinery can get moving beforehand. A separate safety controller watches the machinery.[^tim-corrado] The touring exhibition Van Gogh Alive began with 30 video outputs held in sync with a classical score.[^tim-vangogh] On Chicago's theMART, timecode ties more than 600 architectural lights to the art projected on the front.[^tim-themart]

The 2024 Olympic opening in Paris stretched along 6 kilometers of the Seine. It ran four hours in 461 sequences with 655 cues, followed on 48 iPads.[^tim-paris]

### What happens when the timecode fails, and who takes over?

The desk coasts for a moment, and then a person drives. When code stops, a grandMA3 keeps counting by itself for a set time and changes color to show it.[^tim-maslots] Sound on Sound's Hugh Robjohns advises setting a backup player the same way, and having it ignore the code if it comes back, as "probably the safest option."[^tim-robjohns]

Schiller had it happen twice on one rock show. Guitar was bleeding into the timecode line from the drum technician's rack, the desk couldn't read it, and the crew finished the demo by hand. The operator, he wrote, "must be prepared for this at all times."[^tim-schillerrock] At All Time Low's shows in 2018 the video ran from the band's click, so if they stopped the click the picture froze, and designer Jeff Maker had it fade if they talked too long.[^tim-atl]

Seattle found out in public. At midnight on January 1, 2008, a corrupted computer file forced the crew at the Space Needle to launch by hand.[^timx-register] Most of the shells went up that way, and the show ran three minutes long and out of step with its music.[^tim-seattle] A 2026 projection show at Rockefeller Center kept a second, analog timecode line ready to swap in.[^tim-rockefeller]

These are the people who catch it:

| Job | What they do |
|---|---|
| Show caller or stage manager | Says "go"; Paris also had a timecode and audio supervisor among its callers[^tim-paris] |
| Lighting designer | Decides what it looks like[^tim-rockol] |
| Lighting programmer | Builds the looks and cues in the desk[^tim-eilish] |
| Lighting director | Goes on the road and runs it, sometimes calling the followspots too[^tim-tpizimmer] |
| Playback engineer | Runs the computer that plays the tracks and sends the timecode[^tim-namm] |
| Video operator or VJ | Plays the screens, live or chasing code[^tim-afrojack] |
| Pyrotechnician | Fires the effects, and can call any of them off[^tim-ontario] |
| Automation operator | Runs each scenery move with a "go"[^tim-machinedesign] |
