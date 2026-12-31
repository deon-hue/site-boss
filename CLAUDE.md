# Site Boss: rules for anybody changing the game

Every job must look and work the same. When a new job is added:

1. It uses the detailed 3D graphics at every stage: meeting, quote, plan, every work step and handover. The flat drawings are only a fallback, never the design.
2. It has the same arrival: pull up, use the path and front door, get shown to the job, measure up.
3. The house, materials and street match in every view. Materials are on site before the trades.
4. Every step lists the tools it needs (`tool:`), so "Load the van" can hire or buy what is missing.
5. It works with weather, insurance, accidents, theft, stage payments and the job overview.
6. Before it goes live, visit every job (old and new) at every stage, sideways and upright, and check the detailed pictures are showing. Then play each job to the end and check the money adds up.

Changes go in the private preview first. They go live only when the owner says so. No adverts, links or company names in the game until asked.

## The customer explains the job, on every job
- Once they have taken you to the job, the customer faces the player with the job behind them and explains what they want in speech bubbles. Only then does the player measure up, look at any plans and ask questions.
- A new job needs its own lines in `TELL` and its own person in `LOOKS`, both in the same order as `JOBS`. Check that the job can be seen behind them, and that the bubble does not cover their face with the screen upright or sideways.

## Every customer has their own house
- A new job needs its own entry in `HOMES`, in the same order as `JOBS`, and it must not look like any other. The same house shows at the front, in the back garden, when the lorry is outside, and in the wall and roof colours on the town map.
- The words describing the house (`kd`) must match what is drawn, and materials delivered must match its walls.
- After a quote is sent, every job goes: a wait, the phone ringing, then the customer talking on the phone (`onPhone`) with their own head from `LOOKS`. If they say no, the player re-prices, sends it again and gets another call. A new job gets this by itself once it has its `LOOKS` person; check its face and that a new firm can still win it at a small profit.
- When the customer asks for a better price, every job opens the same page (`reQuote`): each line from `lines()` can go up or down, and what they get, extras, payment, contingency, mark-up and money off can all be changed. Changing a line changes the price, never what the job costs.
- Colour alone is not enough to make a house look different. Give each new `HOMES` entry its own mix of shape and front garden: door position (`dr`), bay, wing (`wg`), built-in garage (`int`), path (`pth`) and front garden (`yd`), or `fl` for the bigger jobs. Look at it from the van, at the front door, from the back garden and with the lorry outside.
- The van stops just before the customer's path, never past the house, and the house stays in view on the walk to the door.
- Every small job needs a `SUP` entry, so the quote can offer "You buy it all", "They buy (the main part)" or "Labour only". Set `n` (what the customer might buy), `i` (which cost lines that is), `k` (lines that always stay yours, like skips and fees), `o` (the line the choice of finish belongs to) and `w:'part'` if this customer wants to buy it themselves. If they do, `says` and `TELL` must say so plainly.
- How customers pay depends on how long the job takes (`payCls`, from `d`). Under two weeks: a deposit for materials, then the rest on completion. Two to three weeks: the same, with one stage payment as a choice. Longer jobs and extensions: stage payments. Never ask for more money before the work it pays for is done, and always finish with the final bill.
- With a job on, nobody waits at home for an answer. Sending a quote goes back to the current job (`park`, `C.pend`), the customer rings on site (`callIn`), and any change to the price is made at home that evening (`tonight`). Only wait at home when there is no job on. One customer at a time: nobody new rings while a quote is waiting.
- Hands-on parts indoors: keep the camera below the ceiling (2.4 m) in both the upright and sideways views, and look at the screen after the camera has settled (5 seconds or more), not just when it opens.
- Money and tax: everybody starts self-employed (their earnings are their own money) and is only advised to go limited later. Tax, VAT and CIS bills come out of the savings account (`C.sav`) first, then the bank. The accountant's messages queue in `C.acq` and show one at a time, never over another pop-up.
- Beginners (apprentice and office starts) get a first customer who asks nobody else, a suggested price, and "New words" buttons. Any new job or step that uses a building term needs that term in `WORDS`.
- People: one rig (`Person`) for everybody. Use the moves in `ACTS` through `perform`, `goTo` for walking and `feel` for the face; new customers need a row in `LOOKS` and in `STYLE`, so their phone portrait matches. Feet never slide, and anything held goes in the hand with `hang`.
- Close-up scenes (`visit`, `deskCall`) use `fit` to keep faces, hands and the thing being worked on in the free part of the screen. Check 360x640, 640x360, 768x1024, 1024x768 and 1440x900. No label, sign or bubble over a face. Things to tap in a room are at least 48 px and light up when pressed.
- Customers don't do the builder's work. Once in a while (`helps`) a helpful one has moved things out of the way, and nothing more.
- Every job, and any new one, needs an entry in `JVIS` for the customer visit: the camera, where people stand (`sp`), what the customer points at for each of their three lines (`say`), two tapes to take (`tp`), and which question belongs to which spot (`q`). Point to the side rather than straight back, so the arm shows. Play it by touch from the door to the price: hand on the tape, hands and faces in the picture, every spot gives an answer.
- Spots to tap hold still while a finger is on them, or the tap is lost.
- Van trouble: nothing breaks on the first job, it's half as likely on the next two, and only cheap faults (`FAULTS`) come up in the first four. Whenever the player is short of money for a repair or another van, offer a loan there and then (`loanShop`), unless nobody will lend. Every vehicle has a yearly service (`SVC`), so a new kind of van needs a price there.
- New work next to old (fence panels, for example) uses the same design as what's already there, in a slightly fresher colour, until it's painted to match. Fence panels are boarded, never flat boards with two rails, which look like gates.
- The boss (`gaf`, lines in `BOSS_SAY`, recordings in `window.BOSS` at the end of the file) is the man from the intro and always has the same voice. He never covers a question, never talks during a customer visit or phone call, and leaves gaps between comments. A new line needs a recording that has been checked word for word.
- Your own pay is never taken automatically with a job's costs. It builds up in `C.wg` (`wage()`), stays in the bank, and the player takes it on a Friday (`friday()`), depending on what's in the bank. Anything new that uses up the player's time adds to it with `wage()`.
- Tax goes into the savings account. Tapping the cash at the top opens it.
- A week for another builder (`subWeek`) is played, and that builder pays you on the Friday. Show every deduction, so the bank never seems to drop for no reason.
- No speed button. The game always runs at normal speed (the owner had 2× taken out).
- Tools by background: apprentice has hand tools plus Dad's old drill and driver and Uncle's old saw (`C.old`), five-year builder a good range, ten-year builder everything, office worker none but money to buy.
- A missing tool can be bought, hired, borrowed (`noLend`, `lendIt`, `lent`) or done without, at loading and on the job. Borrowing is free but limited: three a job, the same tool three times, not for extensions, and what you break you put right.
- The picture must match the button: the laptop is shut (`V.shut`) until "Open the laptop" is pressed.
- The top bar says "Bank", not "Cash". Tapping it opens `savPop()`: current account (`C.cash`) and savings (`C.sav`), with any amount moved either way.
- Talking: when the player and a customer talk face to face, the camera moves in on whoever is speaking, with one speech bubble (`#sayb`) and a recorded voice. It all goes through `TK.talk`. Women have a woman's voice, men a man's, and the player has the builder's voice. A new or changed line needs a new recording in `voice/` (`jN` for job N), checked word for word. With no recording, or with the sound off, the bubble must still work.
- Voice files are part of the game: copy the whole `voice/` folder to both live places. If a recording changes, give it a new letter at the end of its name so nobody hears an old copy.
- Working alone, nobody talks as if there's a crew. Use `alone()`, `by()` and `ourLot()`: the customer speaks to one person, to "you both" with one helper, and to the crew only when there is one.
- "Watch a video first" plays a short clip (`howTo`, lines in `VIDS`): FixIt Videos, presented by Fran, always skippable. Never use a real video site's name. Any new step that offers a video needs an entry and a recording (`v_`), and the work must be in clear view.
- The accountant is Jan (`ACC`): an older woman with grey hair and glasses, always "she". Her face and voice (`janRow`, `janTalk`, recordings `ac_`) come with every message, and her face is biggest when she introduces herself.
- Phone calls are spoken too (`PH9`, recordings `pN` for customer N and `pb` for the player's replies). Every sentence a customer can say on the phone, and every reply, needs a recording. Sums of money are shown but never spoken, so put them in a sentence of their own that starts with "£" or "About £", and make sure the rest makes sense without it.
- Tapping a reply says it out loud first, then does it. A tap on the card skips ahead, and with the sound off it happens straight away.
- The boss is only on the screen while he's talking. The player asks for his advice from the diary ("Ask the Site Boss for advice"), so never tell them to tap his face.
- He says how long each job takes, which day it starts and finishes, and when a weekend falls in the middle (`dayNews`, recordings in `voice/pda.mp3`). Every length, weekday and weekend combination needs a recording.
- The calendar counts working days. A job's last day is `lastDay()` (start + days + delay - 1). Small jobs can start on any weekday (`soon`), extensions start on a Monday. Show the weekday with any date that matters (`dw`).
- The work chart (`programme`) never runs past the job's last day. The boss waits for the player's first touch before he pops up, because browsers block sound until then.
- Say it on the phone first, then go (`sayFirst`): the scene never changes while somebody is still talking on the phone. A new scene stays dark until its picture is ready (`seen9`), and only then does anything move or speak.
- At the front door, the player's reply answers what that customer just said, and leads into what they say next. Read any new conversation through from start to finish. Lines the player can say to anybody live in `voice/pbb.mp3`. The voice leaves out words it doesn't know, so check every recording word for word.
- Anything that names a day must match the date in the top bar. "It's payday" only comes up on a Friday. If the work runs past one, less than a week's pay waits for the next Friday, and a week or more brings up "Payday was on Friday" with today's date. When a week goes by in one go, its pay belongs to the Friday it ended on, not the Monday after (`wage(x, day)`).
- Payday: every Friday's pay is counted by itself. If a stage takes weeks, list each Friday and its amount. Only say "you haven't paid yourself for weeks" if the player was asked and chose to leave it. The date at the top must match the pop-up.
- The Site Boss tells you about tool shop offers and courses now and again during a job. Courses are hands-on, on a Saturday, taught in his voice, and each ticket must make a real difference to the money or the work.
- While work is being done, every job gets the same level of detail: real surfaces (`matOf`), properly modelled tools and materials (`KIT9`), and room fittings (`fitRoom`). Any new job or step must use them too. Nobody's head may block the camera, and shading must switch off on slow phones (`lite`).
