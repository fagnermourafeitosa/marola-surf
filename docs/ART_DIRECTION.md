# Art Direction

How the page of Marola looks, and every decision about it, newest first. The table is the index; each decision links to its description, with pictures of the page.

## Premise

**Whoever opens the page sees the game move.** It has the colours, the letters and the plates of the game, but its cover is not the opening screen of the game: who presses the button has to see that he has arrived somewhere else. It wants to be played and sent on. A picture that does not make one want to surf does not belong here.

## The Story

**The page is one session in the game.** Who scrolls goes through it in the order of a player: he wants it, sees that it is different, makes it his own, rides a wave, and goes. Every part has one job, and makes one ask what the next one answers.

| Act | Part | Its job | What the visitor feels |
|---|---|---|---|
| **I want it** | 1. Cover | the most beautiful wave we have, ridden behind the logo, and one button, *I want to play*; at the lower right the last launch, with a button to it | Look at that |
| | 2. Nazaré | what wave that was, and the way into its water; under it, a field for who wants to hear of the next ones | I want to drop into that one |
| | 3. Surf on the bus | the game on a phone: a film, two pictures, what the thumbs do and *Play now*, all seen at once | I can play right here |
| | 4. Challenge a friend | a wave with a number on it, to beat or to send on | I can do better |
| **It is different** | 5. There is no trick button | the one thing no other game has | I have never seen a game like this |
| | 6. Learn to surf | the menu of the lessons: all of it, or one thing | It will show me how |
| **It is mine** | 7. Pick your beach | the places, the next one in grey, and a field for who wants to hear when it opens | I want to surf there |
| | 8. Choose the hour | their light | Like this |
| | 9. Make it you | the surfer | This is me |
| | 10. Pick your board | the choice of the game, to press right there | Which one is mine? |
| **My wave** | 11. Then the horn blows | the second great picture, when one begins to scroll faster | A giant is coming |
| | 12. Moves | what can be done on it | What do I do now? |
| | 13. Then the mark falls | what it was worth | Was it good? |
| | 14. Three levels, and none is easy | the dare: nobody tells you which wave is the good one | I know the sea, let me try |
| | 15. Watch it again | the wave becomes a film | I want to see that once more |
| **Go** | 16. The glitches | a dare | Now I am curious |
| | 17. Your wave is coming | *Play*, or send the page to a friend | Go |

Rules:

* **First what makes one want it, then how it works.** No instruction stands before the reason to play.
* **The strongest stands at the top.** Many leave after two or three parts: these alone must be enough to press *Play*.
* **A great picture after every stretch of reading.** Nazaré, the beaches and the giant carry the rest.
* **One subject, one place.** What belongs together is not told in two parts of the page.
* **A new part says its act, its job and what it makes one feel,** and gets its row here. When it has none, it does not come in.
* **The cover has one button and no menu.** What the page has is found by scrolling.

## Design System

It is the one of the menu of the game. The page has no colours or letters of its own.

### Colours

| Name | Value | For |
|---|---|---|
| `--ink` | `#12060d` | outlines, hard shadows, letters on yellow |
| `--sun` | `#ffc53a` | the only accent: the chosen thing and the main button |
| `--cream` | `#fff3d6` | text, the light line round a frame |
| `--peach` | `#ffd9a0` | small labels |
| `--wine` | `rgb(38 9 19 / .985)` | the inside of a panel |
| teal | `#17b3a6`, `#0b8f96` | the wave in the drawings of the moves |
| green | `#2fd36b` | only what opens WhatsApp |
| sunset | `#f0503f`, `#ff8a3d`, `#ffb84a` | the sky in the drawings of the moves |

### Letters

* **The loud voice**, for titles, menu, buttons and names: italic, weight 800, capitals, `"Avenir Next Condensed", "DIN Condensed", "Arial Narrow", Impact, sans-serif`, with a hard shadow of ink down to the right.
* **The quiet voice**, for running text: weight 500, `"Avenir Next", Avenir, "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif`.

### Shapes

* **The yellow plate:** a stripe with both ends cut at an angle, behind the chosen word and the main button. It runs in from the left.
* **The frame:** wine inside, an edge of ink, a line of cream, an edge of ink again, and a hard shadow. No round corners, no blur.
* **What can be pressed:** a line of light above and a darker edge below, so that it stands out a little. It goes down under the finger, and the chosen one of a list is already down. What is flat is only to be read. Only on this page: see [Relief on what can be clicked](#relief-on-what-can-be-clicked).
* **The key:** cream, with a darker lower edge, so that it looks like one to press.
* **The cover:** a film of the giant of Nazaré over all of it, without a shout or a mark; the logo at the upper left, the one yellow plate at the lower left, the card of the last launch at the lower right.

### Pictures

* `assets/brand/marola.svg`, the logo; `assets/title/`, the bay behind the page and the surfer of the surf report; `assets/beaches/`, the card of each beach.
* Pictures and films come from the running game, in the light and with the shouts it has.

## To add a decision

An art decision is any choice about how the page looks: layout, picture, film, colour, letters, movement, share picture. It counts also when the user decides to keep something as it is.

1. **Take the "before" picture first**, in the browser, before you change anything.
2. **Make the "after"** with the same window and the same place on the page.
3. **Show both to the user** and wait for the answer. Only the user takes an art decision.
4. **After the yes, in the same step:** save the pictures in `docs/assets/art-direction/<decision-slug>/` as `before.webp` and `after.webp`, add a row on top of the table, write the description (the problem, the decision, the pictures), and link decision and specification to each other.

Rules:

* **No decision without a picture.** When there was nothing before, write that and show the one picture.
* Before you change something visual, read the decisions about it. The most recent one prevails.
* Do not rewrite an old decision. A new one that replaces it gets its own row, and each links to the other.
* No personal data in the pictures.

## Decisions

| Date | Problem | Decision | Specification |
|---|---|---|---|
| 2027-01-01 | The part about the phone showed the old screen in still pictures, and what the thumbs do stood far from it | [Play with your thumbs](#play-with-your-thumbs) | [033](../specs/033-2027-01-01-play-with-your-thumbs.md) |
| 2026-12-31 | The cover looked like the opening screen of the game, so *Play* seemed to do nothing | [The wave on the cover](#the-wave-on-the-cover) | [032](../specs/032-2026-12-31-the-wave-on-the-cover.md) |
| 2026-12-31 | A pause button lay over every film | [Films without a pause button](#films-without-a-pause-button) | none: said by the author |
| 2026-12-31 | On a phone on its side the menu of the cover lay over *Play* | [The menu on a phone on its side](#the-menu-on-a-phone-on-its-side) | none: a defect put right |
| 2026-12-31 | The card of the last launch always opened the game, and who pressed it did not read what is new | [The card leads to the surf report](#the-card-leads-to-the-surf-report) | none: said by the author |
| 2026-12-31 | *Then the mark falls* was a table of what each move is worth, beside a film with a mark of the old calculation | [A mark that is earned](#a-mark-that-is-earned) | [031](../specs/031-2026-12-31-a-mark-that-is-earned.md) |
| 2026-12-31 | The page called the phone a beta in three places, and told of it only in the fifth part | [The phone comes third](#the-phone-comes-third) | [030](../specs/030-2026-12-31-the-phone-comes-third.md) |
| 2026-12-31 | In the game the lighthouse of Nazaré stands on the left now, and the card still showed it on the right | [The lighthouse of Nazaré on the left](#the-lighthouse-of-nazaré-on-the-left) | none: said by the author |
| 2026-12-30 | Behind the wave of Pipeline stood hills and houses that nobody sees there, and the game no longer has them | [Pipeline looks out to sea](#pipeline-looks-out-to-sea) | [028](../specs/028-2026-12-30-pipeline-looks-out-to-sea.md) |
| 2026-12-30 | The card of Nazaré showed a crowd and a lantern that the game no longer has, and the card of the Arpoador a view that its camera does not show | [The beach cards of today](#the-beach-cards-of-today) | none: said by the author |
| 2026-12-30 | Films of other moves show the mouth of a tube too, and it never spat | [Every tube spits](#every-tube-spits) | [027](../specs/027-2026-12-30-every-tube-spits.md) |
| 2026-12-30 | The spit of the tube was only a line in the surf report, and the launches grew without an end | [The tube spits in the report](#the-tube-spits-in-the-report) | none: said by the author |
| 2026-12-30 | A tube of the game can spit now, and no tube on the page did | [The tube spits on the page](#the-tube-spits-on-the-page) | [026](../specs/026-2026-12-30-the-tube-spits-on-the-page.md) |
| 2026-12-30 | *Open roadmap* is a word of those who make the game, not of those who play it | [The roadmap is a surf report](#the-roadmap-is-a-surf-report) | none: said by the author |
| 2026-12-30 | The news stood only on the open roadmap, and the cover said nothing of it | [The last launch on the cover](#the-last-launch-on-the-cover) | [025](../specs/025-2026-12-30-new-sea-on-the-page.md) |
| 2026-12-30 | The game has a new sea, a new wave and a wind, and the page still showed the old ones | [The new sea on the page](#the-new-sea-on-the-page) | [025](../specs/025-2026-12-30-new-sea-on-the-page.md) |
| 2026-12-29 | The open roadmap read like a changelog: a table with a feature, a day and a status in each row | [Every release is a launch](#every-release-is-a-launch) | [023](../specs/023-2026-12-29-every-release-is-a-launch.md) |
| 2026-12-29 | Arpoador can be played, and the card was still grey, as the next beach | [Arpoador among the beaches](#arpoador-among-the-beaches) | none: said by the author |
| 2026-12-29 | The page said that a new beach is coming, and not which one | [Arpoador comes next](#arpoador-comes-next) | none: said by the author |
| 2026-12-29 | "Quer saber quando ficar pronto?" stood beside "Já roda no iPhone e no Android." | [A promise over the field](#a-promise-over-the-field) | none: said by the author |
| 2026-12-29 | The page called the mobile mode an alpha, and the game now runs on iPhone and Android | [Mobile is a beta](#mobile-is-a-beta) | none: said by the author |
| 2026-12-29 | Itaúna was in the game and not among the beaches of the page | [Itaúna among the beaches](#itaúna-among-the-beaches) | none: approved on the page |
| 2026-12-29 | The two spins were taught with keys that nobody needs | [Let go of the spin](#let-go-of-the-spin) | none: the steps of the game |
| 2026-12-29 | Nothing on the page asked one to challenge a friend | [Challenge a friend](#challenge-a-friend) | none: approved on the page |
| 2026-12-29 | Version 3.0 was out, and the page said nothing of what it brought | [Version 3 on the page](#version-3-on-the-page) | none: approved on the page |
| 2026-12-29 | The surfers of the game were modelled anew, and the page still showed the old one | [The surfers of today](#the-surfers-of-today) | none: new pictures and films in the same places |
| 2026-12-28 | The shared link still showed the man of the old cover | [The couple on the shared link](#the-couple-on-the-shared-link) | none: a new picture in the same place |
| 2026-12-28 | The cover showed only a man | [A woman and a man on the cover](#a-woman-and-a-man-on-the-cover) | none: a new picture in the same place |
| 2026-12-28 | Nobody could see on the page that the game grows, nor what may come | [An open roadmap](#an-open-roadmap) | [022](../specs/022-2026-12-28-open-roadmap.md) |
| 2026-12-28 | The page invited to play on a phone and did not say that the game still stutters there | [Mobile says that it is an alpha](#mobile-says-that-it-is-an-alpha) | [020](../specs/020-2026-12-28-mobile-is-being-optimized.md) |
| 2026-12-28 | Who has just seen the best wave could not ask for more of them | [A field under the film of Nazaré](#a-field-under-the-film-of-nazaré) | [019](../specs/019-2026-12-28-tell-me-the-next-beach.md) |
| 2026-12-28 | Who wants more beaches could not say so | [A field for the next beach](#a-field-for-the-next-beach) | [019](../specs/019-2026-12-28-tell-me-the-next-beach.md) |
| 2026-12-27 | A player can pick his board now, and the page did not show it | [Pick your board](#pick-your-board) | [018](../specs/018-2026-12-27-pick-your-board.md) |
| 2026-12-27 | The film of the giant was from an older version of the game | [The giant with the board of Brazil](#the-giant-with-the-board-of-brazil) | [017](../specs/017-2026-12-27-giant-with-the-brazil-board.md) |
| 2026-12-27 | Under Play stood one more sentence that is not needed | [Nothing under Play](#nothing-under-play) | [016](../specs/016-2026-12-27-nothing-under-play.md) |
| 2026-12-27 | The game has levels now, and neither the words nor the pictures of the page showed them | [Three levels, and none is easy](#three-levels-and-none-is-easy) | [015](../specs/015-2026-12-27-levels.md) |
| 2026-12-27 | The game has the whole screen on a phone now, and the page did not lead there | [The way in on a phone](#the-way-in-on-a-phone) | [014](../specs/014-2026-12-27-way-in-on-a-phone.md) |
| 2026-12-27 | The green button said three different things | [One wording for WhatsApp](#one-wording-for-whatsapp) | [009](../specs/009-2026-12-27-one-wording-for-whatsapp.md) |
| 2026-12-27 | At the end a title said what the two buttons under it say already | [Only the buttons at the end](#only-the-buttons-at-the-end) | [013](../specs/013-2026-12-27-only-the-buttons-at-the-end.md) |
| 2026-12-27 | Under Play the cover made a promise that is not needed | [A quieter cover](#a-quieter-cover) | [012](../specs/012-2026-12-27-quiet-cover.md) |
| 2026-12-27 | The man on the cover was not the man who enters the water | [The man on the cover is the man of the game](#the-man-on-the-cover-is-the-man-of-the-game) | none: a new picture in the same place |
| 2026-12-27 | The part about the surfer explained in words what one screen of the game shows | [The maker speaks for itself](#the-maker-speaks-for-itself) | [011](../specs/011-2026-12-27-the-maker-speaks.md) |
| 2026-12-27 | The page described what he looks like, and not who he is | [He has a temper](#he-has-a-temper) | [010](../specs/010-2026-12-27-he-has-a-temper-of-his-own.md) |
| 2026-12-27 | The page showed the old panel of the film, and said that one has to save before one can share | [Sharing takes one press](#sharing-takes-one-press) | [008](../specs/008-2026-12-27-sharing-in-one-press-and-the-credits.md) |
| 2026-12-27 | The credits were one long line of small letters | [The credits in a panel](#the-credits-in-a-panel) | [008](../specs/008-2026-12-27-sharing-in-one-press-and-the-credits.md) |
| 2026-12-27 | The page began strongly and then was a catalogue, without a story | [One session in the game](#one-session-in-the-game) | [007](../specs/007-2026-12-27-one-session-in-the-game.md) |
| 2026-12-27 | In the main film every move was so close that one did not see the wave | [The whole wave in the film](#the-whole-wave-in-the-film) | [006](../specs/006-2026-12-27-clean-first-wave-and-the-glitches.md) |
| 2026-12-27 | The first wave has a clean screen now, and the phones showed the old one | [The clean first wave on the phone](#the-clean-first-wave-on-the-phone) | [006](../specs/006-2026-12-27-clean-first-wave-and-the-glitches.md) |
| 2026-12-27 | Nothing on the page made one curious about what is hidden in the game | [A title with a glitch](#a-title-with-a-glitch) | [006](../specs/006-2026-12-27-clean-first-wave-and-the-glitches.md) |
| 2026-12-27 | Nazaré was grey in the main film, and the other films were better to watch | [Nazaré late in the afternoon](#nazaré-late-in-the-afternoon) | [005](../specs/005-2026-12-27-he-reacts-and-his-wave-travels.md) |
| 2026-12-27 | One hardly saw that the page can be sent on, and nothing invited to do it | [Send the page to a friend](#send-the-page-to-a-friend) | [005](../specs/005-2026-12-27-he-reacts-and-his-wave-travels.md) |
| 2026-12-27 | The page did not show that the surfers react, that a wave can be sent as a video, and that the first wave is guided | [He reacts, and his wave travels](#he-reacts-and-his-wave-travels) | [005](../specs/005-2026-12-27-he-reacts-and-his-wave-travels.md) |
| 2026-12-27 | Who likes the game had no way to thank its author, and a small cup in the footer was too shy | [Buy me a coffee](#buy-me-a-coffee) | [004](../specs/004-2026-12-27-buy-me-a-coffee.md) |
| 2026-12-27 | The page did not say who made the game | [Who made it](#who-made-it) | [003](../specs/003-2026-12-27-nazare-opens-the-page.md) |
| 2026-12-27 | The stance and the pigdog are new in the game, and in the game the lip hides the pigdog | [Regular, goofy and the pigdog](#regular-goofy-and-the-pigdog) | [003](../specs/003-2026-12-27-nazare-opens-the-page.md) |
| 2026-12-27 | The beach that is like no other was not on the page | [Nazaré opens the page](#nazaré-opens-the-page) | [003](../specs/003-2026-12-27-nazare-opens-the-page.md) |
| 2026-12-26 | The main words spoke of the player, not of the wave | [The wave is in charge](#the-wave-is-in-charge) | [002](../specs/002-2026-12-26-the-wave-is-in-charge.md) |
| 2026-12-26 | One could not see what can be clicked | [Relief on what can be clicked](#relief-on-what-can-be-clicked) | [001](../specs/001-2026-12-26-page-of-the-game.md) |
| 2026-12-26 | On a phone the pictures were those of the computer, only smaller, and the phone was named far below | [Made for the phone first](#made-for-the-phone-first) | [001](../specs/001-2026-12-26-page-of-the-game.md) |
| 2026-12-26 | The game had no page | [The page is the opening screen of the game](#the-page-is-the-opening-screen-of-the-game) | [001](../specs/001-2026-12-26-page-of-the-game.md) |

### Play with your thumbs

**On the page:** yes.

**The problem:** the phones showed the old screen of the game in three still pictures, one of them mostly a window with a question. What the thumbs do stood loose under *Learn to surf*, also on a computer. The sentence said that an iPhone needs the icon.

**The decision:** the large phone shows a film of a wave at Arpoador, in which the directions and the yellow button answer to every touch. Beside it he paddles at Pipeline, and a lesson. What the thumbs do and the line for left-handed players stand under the phones. Title, phones and words are as high as the window allows, so that all of it is seen at once on a computer. It replaces the fourth decision of [The phone comes third](#the-phone-comes-third).

| | Before | After |
|---|---|---|
| Wide window | ![Three still pictures, one with a window over it](assets/art-direction/play-with-your-thumbs/before-phone.webp) | ![The film, two pictures, the controls and Play now](assets/art-direction/play-with-your-thumbs/after-phone.webp) |
| Phone | ![The old screen of the game](assets/art-direction/play-with-your-thumbs/before-phone-phone.webp) | ![The film, the controls under it and Play now](assets/art-direction/play-with-your-thumbs/after-phone-phone.webp) |

### The wave on the cover

**On the page:** yes.

**The problem:** the cover had the picture, the logo, the menu and the yellow *Play* of the opening screen of the game. Who pressed *Play* got a screen that looked almost the same, with another *Play* in the same place. Three items of the menu had the words of the menu of the game too, but only scrolled down to a text.

**The decision:** the giant of Nazaré is ridden over the whole cover, in the place of the couple and the bay. The menu is gone, and one button stays: "I want to play" / "Quero jogar". Logo, version, card and corner stay.

* **The film is the wave of before, recorded again** without the shouts and without the mark, for they would lie behind the logo. Its end melts into its beginning.
* **The part of Nazaré, right below, has no film any more,** so that the same wave is not shown twice in a row. Its words, *Drop in* and the field for the email stay.
* **On a phone held upright the card shows too:** the way to the surf report was an item of the menu there.
* **The logo gives way to the buttons in the corner** where the window is narrow. On a phone on its side they lay over it.

It takes the place of [A woman and a man on the cover](#a-woman-and-a-man-on-the-cover), of [The menu on a phone on its side](#the-menu-on-a-phone-on-its-side) and, for the cover, of [The page is the opening screen of the game](#the-page-is-the-opening-screen-of-the-game).

| | Before | After |
|---|---|---|
| On a computer | ![The bay at sunset, the couple with the board, and the menu below Jogar](assets/art-direction/the-wave-on-the-cover/before.webp) | ![A giant wave at sunset with a surfer on it, the logo, Quero jogar and the card](assets/art-direction/the-wave-on-the-cover/after.webp) |
| On a phone | ![The menu lies over the couple](assets/art-direction/the-wave-on-the-cover/before-phone.webp) | ![The logo, Quero jogar, the surfer on the wave, and the card](assets/art-direction/the-wave-on-the-cover/after-phone.webp) |
| On a phone on its side | ![The buttons in the corner lie over the logo, and the card is cut](assets/art-direction/the-wave-on-the-cover/before-phone-on-its-side.webp) | ![Logo, button and card stand clear of one another](assets/art-direction/the-wave-on-the-cover/after-phone-on-its-side.webp) |

### Films without a pause button

**On the page:** yes.

**The problem:** every film had a button to stop it, and the button lay over the picture. On a phone it covered a piece of the shout "In the barrel" on the giant.

**The decision:** the button is gone from all films. They still begin when they come into view and stop when they leave it. For who asked the system for less motion the still picture stays, and there is no longer a button to start the film.

| | Before | After |
|---|---|---|
| On a computer | ![The film of Nazaré with a pause button at the lower left](assets/art-direction/films-without-a-pause-button/before.webp) | ![The same film without the button](assets/art-direction/films-without-a-pause-button/after.webp) |
| On a phone | ![The film of the giant, a pause button over the end of "In the barrel"](assets/art-direction/films-without-a-pause-button/before-phone.webp) | ![The same film, and the shout is whole](assets/art-direction/films-without-a-pause-button/after-phone.webp) |

### The menu on a phone on its side

**On the page:** yes.

**The problem:** on a phone on its side *Play* stands at the end of the first screen, and the menu grows upwards from the end of the cover. With each new item it grew, until it lay over *Play*. [The way in on a phone](#the-way-in-on-a-phone) says that it must not.

**The decision:** there the menu stands in three columns, right below *Play*, with letters large enough for a finger. The first screen stays as it is, without the menu over it. Upright, on a tablet and on a computer nothing changes.

| Before | After | After, a little further down |
|---|---|---|
| ![A phone on its side: three items of the menu lie over Jogar](assets/art-direction/the-menu-on-a-phone-on-its-side/before.webp) | ![The same screen, and Jogar is free](assets/art-direction/the-menu-on-a-phone-on-its-side/after.webp) | ![Below Jogar the menu in three columns, beside the board and the card](assets/art-direction/the-menu-on-a-phone-on-its-side/after-menu.webp) |

### The card leads to the surf report

**On the page:** yes.

**The problem:** the card of [The last launch on the cover](#the-last-launch-on-the-cover) opened the game, as *Play* beside it does already. Its button had the words of the launch, such as "Get my score".

**The decision:** the card opens the surf report, in the same language, where the launch stands on top with its text and its own button. The button of the card says "See the surf report" / "Ver o Boletim", the same for every launch. Its place, its picture and its headline stay as they are.

| Before | After |
|---|---|
| ![The cover, and on the card the button Buscar minha nota](assets/art-direction/the-card-leads-to-the-surf-report/before.webp) | ![The same cover, and on the card the button Ver o Boletim](assets/art-direction/the-card-leads-to-the-surf-report/after.webp) |

### A mark that is earned

**On the page:** yes.

**The problem:** the part read like a price list. "Floater 2.0" makes nobody want to play, and the film showed a 9.5 of the calculation that the game no longer has.

**The decision:** one large photo sells the mark. At sunset at the Arpoador somebody in a cap looks from a cabin on the beach at a surfer on a green wave, and the laptop before him shows the wave of the game and a great 8.5. Beside it a short text about our own algorithm, and "Get my score". The table and the film are gone; the film was the one of [Pipeline looks out to sea](#pipeline-looks-out-to-sea).

**An exception:** the photo was made for this part and does not come from the running game. Only the screen of the laptop does. The rule for all other pictures stays.

| | Before | After |
|---|---|---|
| On a computer | ![A film beside a table with the value of each move](assets/art-direction/a-mark-that-is-earned/before.webp) | ![A photo of a cabin on the beach at sunset, beside it a text and a button](assets/art-direction/a-mark-that-is-earned/after.webp) |
| On a phone | ![The film, and below it the table](assets/art-direction/a-mark-that-is-earned/before-phone.webp) | ![The photo, and below it the text and the button](assets/art-direction/a-mark-that-is-earned/after-phone.webp) |

### The lighthouse of Nazaré on the left

**On the page:** yes.

**The problem:** In the game the small red lighthouse of Nazaré changes its side. The card still showed it on the right.

**The decision:** Both pictures of the card are taken again. The wide one shows the same wave and the same moment. The square one, for a phone, shows a wave that opens to the other side, so that its whole wall stands over the lighthouse. The films of the page stay: none of them shows the lighthouse. The pictures of earlier launches stay too, because they show the game of their day.

It replaces the card of Nazaré in [The beach cards of today](#the-beach-cards-of-today).

| | Before | After |
|---|---|---|
| Wide | ![A giant wave, the lighthouse on the right](assets/art-direction/the-lighthouse-of-nazare-on-the-left/before-nazare.webp) | ![A giant wave, the lighthouse on the left](assets/art-direction/the-lighthouse-of-nazare-on-the-left/after-nazare.webp) |
| Square | ![The wall of a giant, the lighthouse on the right](assets/art-direction/the-lighthouse-of-nazare-on-the-left/before-nazare-square.webp) | ![The wall of a giant opens to the left, the lighthouse below it](assets/art-direction/the-lighthouse-of-nazare-on-the-left/after-nazare-square.webp) |

### The beach cards of today

**On the page:** yes.

**Newer:** the card of Nazaré is that of [The lighthouse of Nazaré on the left](#the-lighthouse-of-nazaré-on-the-left).

**The problem:** at Nazaré only a small red lighthouse stands before the wave now, and the card still showed the crowd and the large lantern. The card of the Arpoador was taken from a place of its own: who plays there never sees the bay behind him like that, and the surfer only rode along.

**The decision:** both cards are taken again in the game of today. The other three stay.

* **Nazaré:** he turns on the crest of a giant, the wind from the land tears water off it, and the lighthouse stands alone before the sea. The lens is held open, so that the wave and the whole lighthouse are in one picture.
* **Arpoador:** an air 360 over the rock, late in the day, with people standing on it, as the words of the card tell. It is seen by the camera of the game, as he who plays sees it.
* **On a phone** the square picture is cut from the same moment.

It replaces the card of Nazaré in [The tube spits on the page](#the-tube-spits-on-the-page) and the card of the Arpoador in [The new sea on the page](#the-new-sea-on-the-page).

| | Before | After |
|---|---|---|
| Nazaré | ![A giant behind a crowd and a large red lantern](assets/art-direction/the-beach-cards-of-today/before-nazare.webp) | ![A surfer turns on the crest of a giant, a small red lighthouse alone before it](assets/art-direction/the-beach-cards-of-today/after-nazare.webp) |
| Nazaré on a phone | ![The same, square](assets/art-direction/the-beach-cards-of-today/before-nazare-square.webp) | ![The same, square](assets/art-direction/the-beach-cards-of-today/after-nazare-square.webp) |
| Arpoador | ![A surfer rides along a green wave at noon, two peaks behind it](assets/art-direction/the-beach-cards-of-today/before-arpoador.webp) | ![A surfer high in the air over the wave, behind him the rock with people on it, at sunset](assets/art-direction/the-beach-cards-of-today/after-arpoador.webp) |
| Arpoador on a phone | ![The same, square](assets/art-direction/the-beach-cards-of-today/before-arpoador-square.webp) | ![The same, square](assets/art-direction/the-beach-cards-of-today/after-arpoador-square.webp) |

### Pipeline looks out to sea

**On the page:** yes, since version 4.4.0 of the game.

**The problem:** in the game there is only the open sea behind the wave of Pipeline now, and an albatross and a frigatebird fly there. The page showed the old hills and houses.

**The decision:** three films are recorded again there, with the same surfers and moves, as long as before, and one is new.

* **The wind plays too:** the very same barrel, 6.2 s and +449.
* **She carries you. Or she drops you:** the 360 was at the Arpoador. Now it is at Pipeline at sunset, before a tube that spits: +538.
* **Then the mark falls:** it was at Cacimba do Padre. Now she leaps over the wave of Pipeline under an albatross, and gets a 9.5 in place of a 9.3. Its words follow. Replaced on 2026-12-31: [A mark that is earned](#a-mark-that-is-earned).
* **The carve** was the only move without a film. It has one now, +168, with an albatross over the shoulder of the wave. The barrel among the moves is the film above.

| | Before | After |
|---|---|---|
| She carries you | ![A 360 on a wave before a red hill](assets/art-direction/pipeline-looks-out-to-sea/before-spin-360.webp) | ![A 360 before a tube that blows a great cloud, the sun in the open sky](assets/art-direction/pipeline-looks-out-to-sea/after-spin-360.webp) |
| The wind | ![A barrel with hills behind it](assets/art-direction/pipeline-looks-out-to-sea/before-barrel.webp) | ![The same barrel with only the sky behind it](assets/art-direction/pipeline-looks-out-to-sea/after-barrel.webp) |
| The mark | ![9.3 on the screen, wooded hills behind](assets/art-direction/pipeline-looks-out-to-sea/before-mark.webp) | ![9.5 on the screen, only sea and sky behind](assets/art-direction/pipeline-looks-out-to-sea/after-mark.webp) |
| The carve | ![Only the drawing of the carve](assets/art-direction/pipeline-looks-out-to-sea/before-carve.webp) | ![The drawing, and beside it the film of the carve](assets/art-direction/pipeline-looks-out-to-sea/after-carve.webp) |

### Every tube spits

**On the page:** yes.

**The problem:** the floater, the kickout, the airs, the off the lip, the mark, the challenge and the strip of film still showed the mouth of a tube that never spits. [The tube spits on the page](#the-tube-spits-on-the-page) had only looked at the films that are about a tube.

**The decision:** they are recorded again with a spit that comes by itself, with the same surfer at the same beach.

* **The air and the off the lip** are the same rides, and run longer, until the spit comes.
* **The floater, the air 360, the kickout and the mark** are new waves. The mark is 9.3 again.
* **The challenge** is a pigdog of 7.9 s on a giant: +554 in place of +437, on the button, in the link, in the message and on the cover.
* **The cutback, the tail slide and the 360** stay: there is no open tube in them.

| | Before | After |
|---|---|---|
| The air | ![A surfer in the air before two rocks](assets/art-direction/every-tube-spits/before-air.webp) | ![A thick cloud of mist beside the same surfer, coming down](assets/art-direction/every-tube-spits/after-air.webp) |
| The floater | ![A surfer flies over the foam](assets/art-direction/every-tube-spits/before-floater.webp) | ![Mist on the wall behind the surfer](assets/art-direction/every-tube-spits/after-floater.webp) |
| The off the lip | ![A burst of water on the crest](assets/art-direction/every-tube-spits/before-off-the-lip.webp) | ![The same surfer lower on the wall, mist out of the tube behind](assets/art-direction/every-tube-spits/after-off-the-lip.webp) |
| The air 360 | ![A surfer upside down over a calm crest](assets/art-direction/every-tube-spits/before-air-360.webp) | ![The same surfer lands before a tube that blows a great cloud](assets/art-direction/every-tube-spits/after-air-360.webp) |
| The kickout | ![A surfer jumps over the wave, the mouth of the tube is clear](assets/art-direction/every-tube-spits/before-kickout.webp) | ![The same surfer at the crest, mist behind](assets/art-direction/every-tube-spits/after-kickout.webp) |
| The mark | ![A surfer jumps over the wave, the mouth of the tube is clear](assets/art-direction/every-tube-spits/before-mark.webp) | ![The same surfer at the crest, mist behind](assets/art-direction/every-tube-spits/after-mark.webp) |
| The beaten challenge | ![You beat it, over a clear tube](assets/art-direction/every-tube-spits/before-beaten.webp) | ![You beat it, and mist below the words](assets/art-direction/every-tube-spits/after-beaten.webp) |
| The film to share | ![A surfer in a clear barrel on the strip of film](assets/art-direction/every-tube-spits/before-shared.webp) | ![A surfer with mist all around](assets/art-direction/every-tube-spits/after-shared.webp) |
| The strip of film | ![A surfer in a clear barrel on the strip of film](assets/art-direction/every-tube-spits/before-strip.webp) | ![A surfer with mist all around](assets/art-direction/every-tube-spits/after-strip.webp) |

### The tube spits in the report

**On the page:** yes.

**The problem:** the spit of the tube stood in the surf report as a line without a picture. And every new launch made the page longer.

**The decision:** it is a launch, with the picture of the giant of Nazaré, in the second place: above Arpoador and below *Which break is yours?*, which keeps the top and the cover. There are always 10 launches: the new one pushes, and the last one leaves. This time two left, *The first Marola* and *Nazaré: paddle if you dare*, because there were 11.

Before, there was only the line, so there is one picture.

![The launch The tube spits, between Which break is yours? and Arpoador](assets/art-direction/the-tube-spits-in-the-report/after.webp)

### The tube spits on the page

**On the page:** yes, since version 4.2.0 of the game.

**Newer:** the card of Nazaré is that of [The beach cards of today](#the-beach-cards-of-today).

**The problem:** a tube of the game can blow a cloud of mist out of its mouth now, and every tube on the page was without it.

**The decision:** the films and pictures with a tube are recorded again, as like the old ones as they can be. It replaces those of [The new sea on the page](#the-new-sea-on-the-page).

* **Nazaré** keeps its surfer, its light, its cuts and its 30.3 seconds. The wave is a giant of 7.6 metres, because the one before was too small to spit: tail slide, seven off the lips, 7.0. Its words follow, and no longer name the crowd and the lighthouse, which the film does not show.
* **The eight surfers and the pigdog** are the same rides. The first of the eight begins about one second later, to catch the spit.
* **The barrel** is another wave at Pipeline, with a weak spit.
* **The cards of Pipeline and Nazaré** are the same wave some seconds later.
* **The spit is never forced:** a wave is chosen on which it comes by itself. So the beaten challenge, the barrel on the strip of film and the film to share stay as they were.

| | Before | After |
|---|---|---|
| Nazaré | ![A surfer above the crest at sunset](assets/art-direction/the-tube-spits-on-the-page/before-nazare.webp) | ![A cloud of mist on the wall of a giant, the surfer below it](assets/art-direction/the-tube-spits-on-the-page/after-nazare.webp) |
| The horn | ![A blonde surfer in a clear barrel](assets/art-direction/the-tube-spits-on-the-page/before-horn.webp) | ![The same surfer, mist all over the wall before her](assets/art-direction/the-tube-spits-on-the-page/after-horn.webp) |
| The pigdog | ![A surfer with a moustache in a clear barrel](assets/art-direction/the-tube-spits-on-the-page/before-pigdog.webp) | ![The same surfer, mist before him](assets/art-direction/the-tube-spits-on-the-page/after-pigdog.webp) |
| The barrel | ![A blonde surfer at the mouth of the barrel](assets/art-direction/the-tube-spits-on-the-page/before-barrel.webp) | ![The mouth of a barrel with two thin clouds of mist, the surfer still inside](assets/art-direction/the-tube-spits-on-the-page/after-barrel.webp) |
| Pipeline | ![A surfer in a clear barrel](assets/art-direction/the-tube-spits-on-the-page/before-pipeline.webp) | ![The same surfer, a cloud of mist before her](assets/art-direction/the-tube-spits-on-the-page/after-pipeline.webp) |
| The beach Nazaré | ![A giant before the crowd, water torn off its crest](assets/art-direction/the-tube-spits-on-the-page/before-beach.webp) | ![The same giant, mist blown out of its mouth and up over the crest](assets/art-direction/the-tube-spits-on-the-page/after-beach.webp) |

### The roadmap is a surf report

**On the page:** yes. It gives [An open roadmap](#an-open-roadmap) another name.

**The problem:** *open roadmap* is technical. A player does not know what it is, and it says nothing of the sea.

**The decision:** the page is called *Surf report*, in Portuguese *Boletim*: every surfer reads it before he paddles out, to know how the sea is and what comes. What can be played stands under *In the water*, *No mar*; what may come, and the form for an idea, under *On the horizon*, *No horizonte*, a heading that was not there before. The button on the cover and the last word of its menu have the new name too. The address stays `roadmap/`, because it has been shared.

| | Before | After |
|---|---|---|
| The top | ![The title Open roadmap, and below it Já está na água](assets/art-direction/the-roadmap-is-a-surf-report/before.webp) | ![The title Boletim, and below it No mar](assets/art-direction/the-roadmap-is-a-surf-report/after.webp) |
| The end | ![The form for an idea without a heading](assets/art-direction/the-roadmap-is-a-surf-report/before-horizon.webp) | ![The heading No horizonte over the form](assets/art-direction/the-roadmap-is-a-surf-report/after-horizon.webp) |

### The last launch on the cover

**On the page:** yes.

**Newer:** the button leads to the surf report: [The card leads to the surf report](#the-card-leads-to-the-surf-report).

**The problem:** what is new in the game could be read only on the open roadmap. Who opens the page did not see it. The cover of the game shows it on a card.

**The decision:** the same card on the cover of the page: the picture of the last launch, its headline, and one button that opens the game at that beach. It stands at the lower right, over their legs, and covers no face and no item of the menu. Everybody sees it, every time. On a phone held upright it is not there. The next launch with a picture takes its place by itself.

| Before | After |
|---|---|
| ![The cover with the two surfers and the menu](assets/art-direction/the-new-sea-on-the-page/before-cover.webp) | ![The same cover with the card of Nazaré at the lower right](assets/art-direction/the-new-sea-on-the-page/after-cover.webp) |

### The new sea on the page

**On the page:** yes.

**Newer:** the card of the Arpoador is that of [The beach cards of today](#the-beach-cards-of-today).

**The problem:** each beach of the game has its own wave, its own water and its own wind now. The page showed none of it.

**The decision:** every film and picture with the sea in it is recorded again in the game of today, with the same surfers, clothes and moves. It replaces the films and pictures of [The surfers of today](#the-surfers-of-today).

* **The wind alternates,** and with it the side of the wave and the hour, also at the same beach: from the land a curtain of water off the crest, from the sea wrinkled water, along the beach half as much.
* **Nazaré** is a new wave: tail slide, off the lip, air and two floaters, 7.4.
* **Nazaré and the eight surfers are the two great films,** and are the only ones in 1920 × 1080 with little loss. All others are light.
* **The challenge** is a pigdog of 6 s at Cacimba do Padre: +437 in place of +371.
* **The mark** is 9.3 in place of 8.6.
* **On the open roadmap** only the opening picture changes. The pictures of past launches are history and stay.

| | Before | After |
|---|---|---|
| Nazaré | ![A smooth giant at sunset](assets/art-direction/the-new-sea-on-the-page/before-nazare.webp) | ![The giant with the wind on the water and white threads on its wall](assets/art-direction/the-new-sea-on-the-page/after-nazare.webp) |
| The horn | ![A surfer in purple on a smooth wall](assets/art-direction/the-new-sea-on-the-page/before-horn.webp) | ![The same surfer in the barrel, foam on the wall](assets/art-direction/the-new-sea-on-the-page/after-horn.webp) |
| A beach | ![A man on the foam, far below the church of Itaúna](assets/art-direction/the-new-sea-on-the-page/before-beach.webp) | ![A man on the crest in a burst of water, the church behind it](assets/art-direction/the-new-sea-on-the-page/after-beach.webp) |
| An hour | ![A turn on the crest before red cliffs](assets/art-direction/the-new-sea-on-the-page/before-hour.webp) | ![A turn on the crest at the Arpoador, before its rock](assets/art-direction/the-new-sea-on-the-page/after-hour.webp) |
| On a phone | ![The lesson on smooth water](assets/art-direction/the-new-sea-on-the-page/before-phone.webp) | ![The lesson at the Arpoador, on water wrinkled by the wind](assets/art-direction/the-new-sea-on-the-page/after-phone.webp) |
| The film | ![A floater at noon on the strip of film](assets/art-direction/the-new-sea-on-the-page/before-film.webp) | ![An air 360 at sunset on the strip of film](assets/art-direction/the-new-sea-on-the-page/after-film.webp) |

### Every release is a launch

**On the page:** yes.

**The problem:** the open roadmap showed the releases in a table. Nobody wants to surf because of a table: there was no picture, nothing spoke to the player, and a new beach weighed as much as hair that dries sooner.

**The decision:** a release is an advertisement. It has a headline with a promise or a dare, one short paragraph, one yellow button that takes him there, and a large picture from the running game without its signs. The newest one is the largest: its picture fills the frame, the words stand in the dark water on its right, and the yellow label *Just in* hangs on it. Those before it have the picture on one side and the words on the other, turn by turn. Version and day are small print, and the status is gone. What has not the strength of a launch is one small line at the end. The headings of the parts are no larger than a headline: the loudest thing on the page is the newest launch. On a phone the pictures are square and the words stand below them.

It takes the place of the two tables of [An open roadmap](#an-open-roadmap). The cover, the form for an idea and the end of the page stay.

| | Before | After |
|---|---|---|
| Wide window | ![A table with the releases, and three rows for each](assets/art-direction/every-release-is-a-launch/before.webp) | ![A surfer in the air over a wave at night, the headline Arpoador: a noite é sua and a yellow button; below it the launch before](assets/art-direction/every-release-is-a-launch/after.webp) |
| Phone | ![The same rows as small blocks](assets/art-direction/every-release-is-a-launch/before-phone.webp) | ![The square picture with the words below it](assets/art-direction/every-release-is-a-launch/after-phone.webp) |

The end of the page:

![The last launches, and the other releases in two columns of small lines](assets/art-direction/every-release-is-a-launch/after-other-releases.webp)

### Arpoador among the beaches

**On the page:** yes. It replaces the grey card of [Arpoador comes next](#arpoador-comes-next).

**The problem:** Arpoador is in the published game since version 3.7.0, but the page still showed the beach in grey, under the label "Próxima praia".

**The decision:** Arpoador is a beach like the others: the card has its colours and no label. Place, picture and words stay as they were, and so does the field for the address under the cards. No beach is named as the next one for now.

| | Before | After |
|---|---|---|
| Wide window | ![Itaúna, and beside her Arpoador in grey with a yellow label](assets/art-direction/arpoador-among-the-beaches/before.webp) | ![Itaúna, and beside her Arpoador in colour, without a label](assets/art-direction/arpoador-among-the-beaches/after.webp) |
| Phone | ![Arpoador in grey with a yellow label](assets/art-direction/arpoador-among-the-beaches/before-phone.webp) | ![Arpoador in colour, without a label](assets/art-direction/arpoador-among-the-beaches/after-phone.webp) |

### Arpoador comes next

**On the page:** no longer, since [Arpoador among the beaches](#arpoador-among-the-beaches). It added to [Itaúna among the beaches](#itaúna-among-the-beaches).

**The problem:** the page promised a new beach and asked for an address, but nobody saw which beach it is.

**The decision:** Arpoador has a card like the others, last in the row and grey: picture, flag, name and words. Only the label "Próxima praia" on it is yellow. The field for the address stays as it was; with six cards it stands under them, across the whole width. The picture is of the beach as it is being made, in the game itself, with the Dois Irmãos behind the wave. **It is the one beach on the page that cannot be played yet**, and the label says so. When it is in the game, its line goes up into the list of beaches and the card gets its colours.

| | Before | After |
|---|---|---|
| Wide window | ![Itaúna, and beside her the frame with the field](assets/art-direction/arpoador-comes-next/before.webp) | ![Itaúna, beside her Arpoador in grey with a yellow label, and under both the frame with the field](assets/art-direction/arpoador-comes-next/after.webp) |
| Phone | ![Itaúna, and under her the frame with the field](assets/art-direction/arpoador-comes-next/before-phone.webp) | ![Arpoador in grey, and under it the frame with the field](assets/art-direction/arpoador-comes-next/after-phone.webp) |

### A promise over the field

**On the page:** yes. It changes one sentence of [Mobile is a beta](#mobile-is-a-beta).

**The problem:** the page says that the game already runs on phones, and asked whether one wants to know when it is ready.

**The decision:** "Te aviso quando chegar a 100% no celular." It goes on from "No computador já está 100%." and says what one gets for the address. The game says the same. *Before* in the frame of *In your pocket* is the picture *After* of [Mobile is a beta](#mobile-is-a-beta).

| | Before | After |
|---|---|---|
| Phone | ![Under Play: Quer saber quando ficar pronto?](assets/art-direction/a-promise-over-the-field/before-phone.webp) | ![Under Play: Te aviso quando chegar a 100% no celular.](assets/art-direction/a-promise-over-the-field/after-phone.webp) |
| In your pocket | ![The frame with the question](assets/art-direction/mobile-is-a-beta/after-pocket.webp) | ![The frame with the promise](assets/art-direction/a-promise-over-the-field/after-pocket.webp) |

### The phone comes third

**On the page:** yes. It replaces [Mobile is a beta](#mobile-is-a-beta) and [A promise over the field](#a-promise-over-the-field). [Specification 030](../specs/030-2026-12-31-the-phone-comes-third.md).

**The problem:** a line at the top, a field on the cover and a frame in *In your pocket* said that the phone is a beta. The game is ready there now. The part of the phone was the fifth one, and half of it explained the controls.

**The decision:** the three are gone. The part of the phone is the third one, right after Nazaré, and only sells: "Surf on the bus.", the pictures and *Play now*. The thumbs and the line for left-handed players stand under the menu of the lessons, in *Learn to surf*. On a phone the menu of the cover no longer lies over *Play*.

| | Before | After |
|---|---|---|
| Cover, phone | ![The cover with the line Beta and the field](assets/art-direction/the-phone-comes-third/before-cover-phone.webp) | ![The cover with Play alone](assets/art-direction/the-phone-comes-third/after-cover-phone.webp) |
| Cover, wide window | ![The cover with the line Beta](assets/art-direction/the-phone-comes-third/before-cover.webp) | ![The cover without a line over it](assets/art-direction/the-phone-comes-third/after-cover.webp) |
| The phone, phone | ![In your pocket with Beta, the field and the controls](assets/art-direction/the-phone-comes-third/before-phone-phone.webp) | ![Surf on the bus, the pictures and Play now](assets/art-direction/the-phone-comes-third/after-phone-phone.webp) |
| The phone, wide window | ![In your pocket with Beta, the field and the controls](assets/art-direction/the-phone-comes-third/before-phone.webp) | ![Surf on the bus, the pictures and Play now](assets/art-direction/the-phone-comes-third/after-phone.webp) |
| Learn to surf, phone | nothing of the controls stood there | ![The menu of the lessons and the controls under it](assets/art-direction/the-phone-comes-third/after-learn-phone.webp) |
| Learn to surf, wide window | nothing of the controls stood there | ![The menu of the lessons and the controls under it](assets/art-direction/the-phone-comes-third/after-learn.webp) |

### Mobile is a beta

**On the page:** yes. It changes the words of [Mobile says that it is an alpha](#mobile-says-that-it-is-an-alpha); the line, the field and their places stay.

**The problem:** the page said *Alpha*, that the mobile mode is being optimized and that it stutters. The game now runs on iPhone and Android.

**The decision:** *Beta* on the yellow strip, and the line at the top says where it runs. On a phone it still says that on a computer the game is already at 100%. The frame in *In your pocket* loses its sentence, for every thing is said once: *Beta*, the question and the field.

| | Before | After |
|---|---|---|
| Phone | ![Alpha: No celular ainda está sendo otimizado](assets/art-direction/mobile-is-a-beta/before-phone.webp) | ![Beta: Já roda no iPhone e no Android](assets/art-direction/mobile-is-a-beta/after-phone.webp) |
| Wide window | ![Alpha: O modo mobile está sendo otimizado](assets/art-direction/mobile-is-a-beta/before.webp) | ![Beta: O modo mobile já roda no iPhone e no Android](assets/art-direction/mobile-is-a-beta/after.webp) |
| In your pocket | ![A frame with Alpha, "Ainda engasga mesmo." and the field](assets/art-direction/mobile-is-a-beta/before-pocket.webp) | ![The frame with Beta, the question and the field](assets/art-direction/mobile-is-a-beta/after-pocket.webp) |

### Itaúna among the beaches

**On the page:** yes. It changes the place of [A field for the next beach](#a-field-for-the-next-beach).

**The problem:** the fifth beach was in the game and not on the page, and five cards in two columns leave a hole.

**The decision:** Itaúna comes last, with the picture of her card in the game; the square one for a phone is of the same moment. In a wide window the frame "Vem praia nova aí." fills the hole beside her: it stands where the next beach will. **With an even number of beaches it goes back under them, across the whole width**, by itself. On a phone nothing but the new card changes.

| | Before | After |
|---|---|---|
| Wide window | ![Four cards, and the frame of the next beach under them](assets/art-direction/itauna-among-the-beaches/before.webp) | ![Itaúna in the third row, and beside her the frame of the next beach](assets/art-direction/itauna-among-the-beaches/after.webp) |
| Phone | ![The frame of the next beach under Cacimba do Padre](assets/art-direction/itauna-among-the-beaches/before-phone.webp) | ![The card of Itaúna, and under it the frame](assets/art-direction/itauna-among-the-beaches/after-phone.webp) |

### Let go of the spin

**On the page:** yes.

**The problem:** the 360 was still taught with the keys of an older version, and the Air 360 did not say that he has to let go. Both are the same thing: hold back, and he spins for as long as you hold.

**The decision:** both end in "Let go at the right moment". On the drawing the last key stands where it is let go of, with the two small arrows of the game. The 360 has four steps in place of six.

| | Before | After |
|---|---|---|
| 360 | ![Six steps, two of them with Space](assets/art-direction/let-go-of-the-spin/before-360.webp) | ![Four steps, the last one says to let go with the nose in front](assets/art-direction/let-go-of-the-spin/after-360.webp) |
| Air 360 | ![Five steps, the last one is nose down](assets/art-direction/let-go-of-the-spin/before-air-360.webp) | ![Five steps, the last one says to let go just before the nose is in front](assets/art-direction/let-go-of-the-spin/after-air-360.webp) |

### Challenge a friend

**On the page:** yes.

**The problem:** the game sends a wave with a number to beat, and the page only said, far below, that a wave can be sent.

**The decision:** a part of its own, the third of the page, right after Nazaré. The film that the game makes stands on the left, three steps beside it, with the cover and the shout that the game shows. Under them two buttons: one opens the game with this very challenge, the other sends it on WhatsApp in its own words. "Send your wave" moved here from the part of the film.

This is the one exception to [One wording for WhatsApp](#one-wording-for-whatsapp): this button sends a challenge, not the page.

| Before, in the part of the film | After |
|---|---|
| ![The film to share beside one sentence](assets/art-direction/challenge-a-friend/before.webp) | ![The film, three steps with two pictures, and the buttons Beat +371 and Challenge on WhatsApp](assets/art-direction/challenge-a-friend/after.webp) |

### Version 3 on the page

**On the page:** yes.

**The problem:** the game was at 3.0, with new commands and the lessons, and the page showed neither the number nor what was new. "The surfer is you" was written for one man.

**The decision:**

* **The version stands under the logo**, small, at its right end. It is the newest one of the open roadmap and changes with it.
* **"Make it you"**, in Portuguese "Dê a sua cara", is the title above the maker.
* **"The wave is in your fingers"** takes the place of the first reason, which named the same four directions, button and brake as the next part.
* **"Learn to surf"** takes the place of the table of keys. It shows the menu of the lessons.
* **A small line under the thumbs** says that left-handed players can swap the sides, with a sign of a phone and its two sides.

| | Before | After |
|---|---|---|
| Cover | ![The cover without a number](assets/art-direction/version-3-on-the-page/before-cover.webp) | ![Version 3.0 under the logo](assets/art-direction/version-3-on-the-page/after-cover.webp) |
| The surfer | ![The title of before](assets/art-direction/version-3-on-the-page/before-title.webp) | ![The title of today](assets/art-direction/version-3-on-the-page/after-title.webp) |
| First reason | ![Four directions, one button and a brake](assets/art-direction/version-3-on-the-page/before-reason.webp) | ![The wave is in your fingers](assets/art-direction/version-3-on-the-page/after-reason.webp) |
| Learn | ![The table of keys](assets/art-direction/version-3-on-the-page/before-learn.webp) | ![The menu of the lessons over the sea](assets/art-direction/version-3-on-the-page/after-learn.webp) |
| Left-handed | nothing | ![The line with its sign](assets/art-direction/version-3-on-the-page/after-left-hand.webp) |

### The surfers of today

**On the page:** yes.

**The problem:** the game has new bodies, a woman, new hair, clothes and boards. The page still showed the old man nearly everywhere.

**The decision:** every film and picture that shows a surfer is recorded again in the game of today, in the same place and of the same size.

* **Nazaré** is one new wave with the board of Brazil: pigdog, floater, 360 and tail slide, 8.6. It replaces the film of [Nazaré late in the afternoon](#nazaré-late-in-the-afternoon).
* **Then the horn blows** shows eight surfers, one after the other, on several beaches. It replaces [The giant with the board of Brazil](#the-giant-with-the-board-of-brazil). The title begins lower, so that it does not cover the surfer.
* **The surfer is you** shows a woman with the duck ring. In English the title was "Make him yours", which no longer fits her. The three tempers are three different people.
* **Moves** have different surfers, clothes, hair, boards and beaches.
* **The mark** is a wave of Cacimba do Padre with an air 360 and a floater: 8.6 in place of 9.7.
* **The film, the phone, the hours, the levels, the beaches and the roadmap** have new pictures.

The cover, the picture of the shared link and the drawings of the boards stay as they are. So does the wide picture of Zé Pequeno, which has no surfer.

| | Before | After |
|---|---|---|
| Nazaré | ![A man in a barrel of Nazaré](assets/art-direction/the-surfers-of-today/before-nazare.webp) | ![A woman in a pigdog at Nazaré](assets/art-direction/the-surfers-of-today/after-nazare.webp) |
| The surfer | ![The old maker with one man](assets/art-direction/the-surfers-of-today/before-surfer.webp) | ![The maker of today with a woman, her duck ring and the board of Brazil](assets/art-direction/the-surfers-of-today/after-surfer.webp) |
| The horn | ![One surfer under a giant](assets/art-direction/the-surfers-of-today/before-horn.webp) | ![One of the eight surfers, on a pink board](assets/art-direction/the-surfers-of-today/after-horn.webp) |
| Moves | ![The old surfer in an air 360](assets/art-direction/the-surfers-of-today/before-moves.webp) | ![The surfer of today in an air 360](assets/art-direction/the-surfers-of-today/after-moves.webp) |
| The mark | ![A wave of 9.7](assets/art-direction/the-surfers-of-today/before-mark.webp) | ![A wave of 8.6](assets/art-direction/the-surfers-of-today/after-mark.webp) |
| The film | ![The old surfer on the strip of film](assets/art-direction/the-surfers-of-today/before-replay.webp) | ![The surfer of today on the strip of film](assets/art-direction/the-surfers-of-today/after-replay.webp) |

### The couple on the shared link

**On the page:** yes.

**The problem:** the cover showed [a woman and a man](#a-woman-and-a-man-on-the-cover), and who got the link still saw the one man of before.

**The decision:** the picture of the link has both of them, in both languages, with the same sentence. The logo and the letters are a little smaller, so that they stay clear of the board.

| | Before | After |
|---|---|---|
| English | ![The picture of the link with one man](assets/art-direction/the-couple-on-the-picture-of-the-link/before-en.webp) | ![The picture of the link with the woman, her board upright, and the man](assets/art-direction/the-couple-on-the-picture-of-the-link/after-en.webp) |
| Portuguese | ![The same picture in Portuguese, with one man](assets/art-direction/the-couple-on-the-picture-of-the-link/before-pt.webp) | ![The same picture in Portuguese, with both of them](assets/art-direction/the-couple-on-the-picture-of-the-link/after-pt.webp) |

### A woman and a man on the cover

**On the page:** yes.

**The problem:** the cover showed only a man.

**The decision:** two surfers stand side by side: a black woman with a big round afro, her board upright beside her, and a man of mixed race with short dark curls. The style of the drawing, the size of the picture and its place are the same, so nothing else on the cover moved. On a phone the board is outside the window, and both faces are seen. The page keeps its own copy of the drawing of the game. It replaces [The man on the cover is the man of the game](#the-man-on-the-cover-is-the-man-of-the-game).

| | Before | After |
|---|---|---|
| Wide window | ![The cover with one man, his board under his arm](assets/art-direction/a-woman-and-a-man-on-the-cover/before.webp) | ![The cover with a woman with an afro, her board upright beside her, and a man with short curls](assets/art-direction/a-woman-and-a-man-on-the-cover/after.webp) |
| Phone | ![The cover on a phone, with one man](assets/art-direction/a-woman-and-a-man-on-the-cover/before-phone.webp) | ![The cover on a phone, with both of them](assets/art-direction/a-woman-and-a-man-on-the-cover/after-phone.webp) |

### An open roadmap

**On the page:** yes.

**The problem:** the page shows the game of today. What came when stood only on GitHub, and what may come stood nowhere.

**The decision:** a page of its own in the same design system. Its cover is lower than the one of the page and closes with the yellow line of the film of Nazaré; on it he rides a green wave, from the film of the game, and *Play* stands beside him. Below stand two tables in the frame of the game, one for the releases and one for the proposals: feature, day, status. Each version has a yellow strip, the status is flat, because it is only to be read. On a phone each feature is a small block. Under the proposals one can send an idea. The page ends as the page of the game does, with *Play*, the coffee and the footer, and the line about mobile stands on top of it too. **A row never reveals a mechanic of the game.** The tables gave way to the launches: [Every release is a launch](#every-release-is-a-launch).

The way in is a dark button in the upper corner of the cover. Where it would lie on the logo, on a phone and in a narrow window, it is the last word of the menu.

There was no such page before, so it has only its own pictures:

| Wide window | Phone |
|---|---|
| ![The open roadmap: a surfer on a green wave, the title, Play, and below the table of the releases](assets/art-direction/open-roadmap/after-roadmap.webp) | ![The same on a phone, the surfer above and the title below him](assets/art-direction/open-roadmap/after-roadmap-phone.webp) |
| ![The table of the proposals and the form for an idea](assets/art-direction/open-roadmap/after-proposals.webp) | |

The way in, on the cover of the page:

| | Before | After |
|---|---|---|
| Wide window | ![The cover with three buttons in the corner](assets/art-direction/open-roadmap/before.webp) | ![A fourth, dark one before them: Open roadmap](assets/art-direction/open-roadmap/after.webp) |
| Phone | ![The menu ends with Your mark](assets/art-direction/open-roadmap/before-phone.webp) | ![After it stands Open roadmap](assets/art-direction/open-roadmap/after-phone.webp) |

### The man on the cover is the man of the game

**On the page:** yes. Replaced by [A woman and a man on the cover](#a-woman-and-a-man-on-the-cover).

**The problem:** the man on the cover was not the man who enters the water. Who pressed *Play* met somebody else on the wave.

**The decision:** the drawing now shows the surfer the game begins with: light brown skin, messy reddish-brown hair and a red shirt with white piping. The 3D surfer of the game stays as he is. Pose, board, size and place are the same, so nothing else on the cover moved. The picture of a shared link has the same man, in both languages. The page keeps its own copy of the drawing.

| | Before | After |
|---|---|---|
| Wide window | ![The cover with a man with short curly black hair](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/before.webp) | ![The same cover with a man with messy reddish-brown hair](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/after.webp) |
| Phone | ![The cover on a phone, with the man of before](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/before-phone.webp) | ![The cover on a phone, with the man of the game](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/after-phone.webp) |
| Shared link | ![The picture of the link, with the man of before](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/before-share.webp) | ![The picture of the link, with the man of the game](assets/art-direction/the-man-on-the-cover-is-the-man-of-the-game/after-share.webp) |

### Mobile says that it is an alpha

**On the page:** yes.

**The problem:** the page invites to play on a phone, and the game does not run well there yet. Who tried it took that for the finished game, and nothing asked him to come back.

**The decision:** a dark line at the very top says so, with *Alpha* on a yellow strip. On a computer it is one quiet sentence. On a phone it also says, in yellow, that on a computer the game is already at 100%, and the field for the e-mail address hangs under *Play*, flat and dark, so that *Play* stays the one thing to press. *In your pocket* says it plainly, "Ainda engasga mesmo.", in the same frame as the other fields. **Every thing is said once:** a word that the line above has already said does not come again. All that the page had for phones stays.

| | Before | After |
|---|---|---|
| Phone | ![The cover: buttons, logo, Play, the surfer](assets/art-direction/mobile-says-that-it-is-an-alpha/before-phone.webp) | ![Over it a dark line with Alpha, and under Play a field with "Quer saber quando ficar pronto?"](assets/art-direction/mobile-says-that-it-is-an-alpha/after-phone.webp) |
| Wide window | ![The cover](assets/art-direction/mobile-says-that-it-is-an-alpha/before.webp) | ![The cover under a dark line with one sentence](assets/art-direction/mobile-says-that-it-is-an-alpha/after.webp) |
| In your pocket | ![The title and the pictures of the phones](assets/art-direction/mobile-says-that-it-is-an-alpha/before-pocket.webp) | ![Between them a frame with Alpha, "Ainda engasga mesmo." and the field](assets/art-direction/mobile-says-that-it-is-an-alpha/after-pocket.webp) |

### A field under the film of Nazaré

**On the page:** yes.

**The problem:** the film of Nazaré is what makes one want more, and there was nothing to ask for it. The one field stood further down, under the beaches.

**The decision:** the same frame, field and button as in [A field for the next beach](#a-field-for-the-next-beach), a second time, under *Desce essa*. Only the words are others: "Quero saber mais das próximas ondas", and no sentence beside them. The yellow plate still hangs over the edge of the film, and the frame stays clear of it.

| | Before | After |
|---|---|---|
| Wide window | ![The end of the film with the plate "Desce essa", and after it the next part](assets/art-direction/a-field-under-the-film-of-nazare/before.webp) | ![Under the plate a frame with "Quero saber mais das próximas ondas", a field and a button](assets/art-direction/a-field-under-the-film-of-nazare/after.webp) |
| Phone | ![The plate under the film, and after it the next part](assets/art-direction/a-field-under-the-film-of-nazare/before-phone.webp) | ![Under the plate the frame, with the button under the field](assets/art-direction/a-field-under-the-film-of-nazare/after-phone.webp) |

### A field for the next beach

**On the page:** yes.

**The problem:** the visitor saw the beaches there are, and nothing told him that another one is coming, or let him ask to be told.

**The decision:** under the cards of the beaches one more frame of the same kind. On the left the promise, on the right the field and its button. The field is cream like a key, but it lies deeper than the panel. The button is a dark one: *Play* stays the one main button. On a phone the button stands under the field, so that a whole address fits. A wrong address gets a red line and one sentence under it. When it worked, field and sentence go, and only the answer stays, in yellow.

| | Before | After |
|---|---|---|
| Wide window | ![The cards of the beaches, and after them the next part](assets/art-direction/a-field-for-the-next-beach/before.webp) | ![Under the cards a frame with "Vem praia nova aí.", a field and a button](assets/art-direction/a-field-for-the-next-beach/after.webp) |
| Phone | ![The last card, and after it the next part](assets/art-direction/a-field-for-the-next-beach/before-phone.webp) | ![Under the last card the frame, with the button under the field](assets/art-direction/a-field-for-the-next-beach/after-phone.webp) |
| The answers | There was nothing. | ![A wrong address, an address being written, and the answer that it worked](assets/art-direction/a-field-for-the-next-beach/after-answers.webp) |

### Pick your board

**On the page:** yes.

**The problem:** since version 2.1.0 a player picks the board of his surfer, and the page did not show it. The screen where one makes the surfer was older than that: he stood there without a board.

**The decision:** a part of its own after the surfer, with the choice of the game itself and in its look: the boards lie in two rows over the dark side of the picture, and one presses them. The surfer holds the one that is picked. Only a title, no sentence, and no number of boards, because more will come. The board of Brazil is picked at first, as in the film that follows. The screen of the maker is taken again, with the board and its tab.

| | Before | After |
|---|---|---|
| Boards | There was nothing. | ![Six boards with their names, and a surfer who holds the board of Brazil](assets/art-direction/pick-your-board/after.webp) |
| Boards on a phone | There was nothing. | ![The surfer above, the boards below](assets/art-direction/pick-your-board/after-phone.webp) |
| The maker | ![He stands without a board](assets/art-direction/pick-your-board/before-maker.webp) | ![He holds his board, and there is a tab for it](assets/art-direction/pick-your-board/after-maker.webp) |

### The giant with the board of Brazil

**On the page:** yes.

**The problem:** the film of "Then the horn blows." showed an older version of the game: he paddled as he no longer does, and there was only one board.

**The decision:** the same scene again in the game of today, with the board of Brazil. Pipeline by day, one move: he paddles, drops in, turns at the bottom and hits the lip. The angle stays: the camera of the game begins near, the wall fills the picture, it opens in the drop and turns with him until the coast shows. The tip and the sign of the level are left out, because the cut would show only half of them.

| Before | After |
|---|---|
| ![After the off the lip, on a white board with a yellow nose](assets/art-direction/giant-with-the-brazil-board/before.webp) | ![After the off the lip, on the board of Brazil](assets/art-direction/giant-with-the-brazil-board/after.webp) |

### Nothing under Play

**On the page:** yes.

**The problem:** under Play stood "On your phone or computer. Nothing to install." It is not needed.

**The decision:** the sentence goes, and the menu follows right after Play. It replaces the quiet line of [A quieter cover](#a-quieter-cover). The large button on a phone stays as it is.

| Before | After |
|---|---|
| ![Play, a quiet sentence and the menu](assets/art-direction/nothing-under-play/before.webp) | ![Play and the menu](assets/art-direction/nothing-under-play/after.webp) |

### Three levels, and none is easy

**On the page:** yes.

**The problem:** since version 2.0.0 the game has levels, and the page did not say so. The large phone showed a screen without them, and the film after a wave a panel that has left the game. Three levels also sound like few.

**The decision:** a part of its own after the mark, over the whole width. The small number stands there first, and the answer to it right below: "There are 3 levels. Don't think it's easy." Then why: nobody tells you which wave is the good one, one has to know the sea. How one goes up or down is not told. In the sea lies the sign of the game, large, and runs: waves come in and the number goes up. The picture is the end of the day at Cacimba do Padre, a wave that stands up behind a surfer who paddles. The large phone and the three pictures of the film are new, from version 2.0.0; the large phone of [The way in on a phone](#the-way-in-on-a-phone) goes. The films stay as they are.

| | Before | After |
|---|---|---|
| Levels | There was nothing. | ![The end of the day, three levels, a board with a wave in it and the number](assets/art-direction/three-levels-and-none-is-easy/after-levels.webp) |
| Levels on a phone | There was nothing. | ![The same on an upright phone](assets/art-direction/three-levels-and-none-is-easy/after-levels-phone.webp) |
| The large phone | ![Without the sign of the level](assets/art-direction/three-levels-and-none-is-easy/before-large-phone.webp) | ![With the sign of the level](assets/art-direction/three-levels-and-none-is-easy/after-large-phone.webp) |
| The film | ![A panel with buttons beside the picture](assets/art-direction/three-levels-and-none-is-easy/before-film.webp) | ![Clip that! over the picture](assets/art-direction/three-levels-and-none-is-easy/after-film.webp) |

### The way in on a phone

**On the page:** yes.

**The problem:** since version 1.15.0 the game has the whole screen on a phone, by an icon on an iPhone and by the press on Play on an Android. The page said that nothing has to be done, Play stood low on his chest, and the three pictures of a phone were older than the closer camera.

**The decision:** on a phone one large yellow button stands under the name, with the icon of the game: Play, full screen. He moves down and keeps his face. The page shows no steps, because an icon made from here would lead to this page; the game says what each phone needs. The three pictures are new, and the sentence over them says how it goes on an Android and on an iPhone. On a computer and on a tablet the cover stays as it was.

| | Before | After |
|---|---|---|
| Cover on a phone | ![Play on his chest](assets/art-direction/the-way-in-on-a-phone/before-phone.webp) | ![A large button with the icon under the name, and his face below it](assets/art-direction/the-way-in-on-a-phone/after-phone.webp) |
| In your pocket | ![Three phones with a small surfer](assets/art-direction/the-way-in-on-a-phone/before-pocket.webp) | ![Three phones with the wave and the surfer larger](assets/art-direction/the-way-in-on-a-phone/after-pocket.webp) |

### One wording for WhatsApp

**On the page:** yes.

**The problem:** the green button said one thing at the top of a computer, another at the top of a phone and a third at the end of the page.

**The decision:** it says the same everywhere, "WhatsApp it" / "Manda no zap". The sign and the green stay as in [Send the page to a friend](#send-the-page-to-a-friend).

| | Before | After |
|---|---|---|
| Wide window | ![Tell a friend on WhatsApp](assets/art-direction/one-wording-for-whatsapp/before.webp) | ![WhatsApp it](assets/art-direction/one-wording-for-whatsapp/after.webp) |
| Phone | ![WhatsApp](assets/art-direction/one-wording-for-whatsapp/before-phone.webp) | ![WhatsApp it](assets/art-direction/one-wording-for-whatsapp/after-phone.webp) |

### Only the buttons at the end

**On the page:** yes.

**The problem:** under the last Play the title "Better with a friend." stood over the two buttons that send the page. The buttons say it already.

**The decision:** the title goes. Under the yellow line stand only the green button and the one for the link. It replaces the title of [Send the page to a friend](#send-the-page-to-a-friend).

| | Before | After |
|---|---|---|
| Wide window | ![A title over two buttons](assets/art-direction/only-the-buttons-at-the-end/before.webp) | ![Two buttons under the yellow line](assets/art-direction/only-the-buttons-at-the-end/after.webp) |
| Phone | ![A title over two buttons](assets/art-direction/only-the-buttons-at-the-end/before-phone.webp) | ![Two buttons under the yellow line](assets/art-direction/only-the-buttons-at-the-end/after-phone.webp) |

### A quieter cover

**On the page:** yes.

**The problem:** under Play stood "Your first wave is a barrel." in the loud voice, between the button and the menu. It is not needed.

**The decision:** the sentence goes. Under Play stands only the quiet line about phone and computer. It replaces the loud promise of [He reacts, and his wave travels](#he-reacts-and-his-wave-travels).

| | Before | After |
|---|---|---|
| Wide window | ![Play, a loud sentence and a quiet one](assets/art-direction/a-quieter-cover/before.webp) | ![Play and one quiet line](assets/art-direction/a-quieter-cover/after.webp) |
| Phone | ![The loud sentence over his shirt](assets/art-direction/a-quieter-cover/before-phone.webp) | ![Play and one quiet line](assets/art-direction/a-quieter-cover/after-phone.webp) |

### The maker speaks for itself

**On the page:** yes.

**The problem:** "Make him yours" was full of explanations: temper, body, weight, height and the front foot, each with its sentence. The screen of the game where one chooses all of it was not there.

**The decision:** that screen opens the part, large, in the language of the page, and on an upright phone in its upright form. Below it stand the three tempers with nothing but their names. Everything else is gone: the sentences, the four bodies, Regular and Goofy. It replaces the words of [He has a temper](#he-has-a-temper) and the two stances of [Regular, goofy and the pigdog](#regular-goofy-and-the-pigdog).

| | Before | After |
|---|---|---|
| Wide window | ![Three tempers with their sentences, four bodies, two stances](assets/art-direction/the-maker-speaks/before.webp) | ![The screen where one makes the surfer, and three pictures with a name](assets/art-direction/the-maker-speaks/after.webp) |
| Phone | ![A long column of pictures and sentences](assets/art-direction/the-maker-speaks/before-phone.webp) | ![The upright screen of the game, and three pictures with a name](assets/art-direction/the-maker-speaks/after-phone.webp) |

### He has a temper

**On the page:** yes.

**The problem:** "Make him yours" spoke of skin, hair, clothes and body. The surfers of the game are hot-headed, cool or clowns, and the page did not say so. In the picture of four surfers nobody could tell why each one moved as he did.

**The decision:** the temper opens that part, with "He has a temper of his own." in the loud yellow voice. Three surfers stand in frames, each with a reaction that his temper has in the game and one short line: the hot-headed one slaps the water, the cool one opens his hands and shrugs, the clown dances. They sit in the same water under the same light, in clothes that stand out from it. The pictures are cut out of the picture of the game, whose own camera comes close when he reacts. Below them one line tells one thing he does when nobody plays, and leaves the rest to be found. In Portuguese the cool one is "Tranquilo". It replaces the picture of the four surfers, and the rule that the page never says that he has feelings: [He reacts, and his wave travels](#he-reacts-and-his-wave-travels).

| | Before | After |
|---|---|---|
| Wide window | ![Four surfers in one picture, then the words about the body](assets/art-direction/he-has-a-temper/before.webp) | ![Three frames, Hot-headed, Cool and Clown, then the words about the body](assets/art-direction/he-has-a-temper/after.webp) |
| Phone | ![A square picture of the four](assets/art-direction/he-has-a-temper/before-phone.webp) | ![The three frames one below the other](assets/art-direction/he-has-a-temper/after-phone.webp) |

The words are gone since then: [The maker speaks for itself](#the-maker-speaks-for-itself). The three pictures stay.

### Sharing takes one press

**On the page:** yes.

**The problem:** in the game one press shares a wave now, right after the film, and keeps it too. The page showed the old panel, with a button to save and none to share.

**The decision:** the picture in the middle of the strip shows the panel of today, in the language of the page. It is the same air as in the shared video below, so both tell of one wave. The words begin with "One press".

| Before | After |
|---|---|
| ![The panel with Save, and the words Save the move](assets/art-direction/sharing-takes-one-press/before.webp) | ![The panel with Share, and the words One press](assets/art-direction/sharing-takes-one-press/after.webp) |

### The credits in a panel

**On the page:** yes.

**The problem:** face, shorts and skin tones stood in one long line at the end of the page, hard to read, and in the way.

**The decision:** in the footer stands only a small underlined word, *Credits*. It opens a panel like the one of the coffee, with one credit below the other: what it is, who made it, and the licence.

| Before | After |
|---|---|
| ![A long line of small letters](assets/art-direction/the-credits-in-a-panel/before.webp) | ![One small word](assets/art-direction/the-credits-in-a-panel/after-footer.webp) |
| none | ![The panel with three credits](assets/art-direction/the-credits-in-a-panel/after-panel.webp) |

### One session in the game

**On the page:** yes. It replaces the order of [The page is the opening screen of the game](#the-page-is-the-opening-screen-of-the-game), and the place of the phone in [Made for the phone first](#made-for-the-phone-first).

**The problem:** the controls of the phone came before the reason to play, and those of the keyboard near the end. The giant was hidden between a list and a setting. No part answered what the one before had made one ask.

**The decision:** the page goes through one session in the game, in five acts: I want it, it is different, it is mine, my wave, go. What each part is there for stands in [The Story](#the-story). The controls are in one place, and who comes with a phone in the hand sees only those of his thumbs. The menu of the cover follows. Words, films and pictures stay.

The whole page, to be read in columns from left to right:

| Before | After |
|---|---|
| ![Cover, Nazaré, phone, no trick button, beaches, surfer, moves, giant, hour, mark, film, keyboard, glitches, the last call](assets/art-direction/one-session-in-the-game/before.webp) | ![Cover, Nazaré, no trick button, phone and keyboard, beaches, hour, surfer, giant, moves, mark, film, glitches, the last call](assets/art-direction/one-session-in-the-game/after.webp) |

### The whole wave in the film

**On the page:** yes. It replaces the framing of [Nazaré late in the afternoon](#nazaré-late-in-the-afternoon); wave, hour and moves stay.

**The problem:** the lens came so close for every move that only the surfer was in the picture. One saw neither the wave nor the place.

**The decision:** the whole wave is in the picture, from the crest to the foam, with the surfer in it. The film opens and ends with the view from the fort, with the crowd, the lighthouse and the sun. The lens comes a little nearer only for the air 360, and the wave is still around him. The camera never leaves the fort.

| Before | After |
|---|---|
| ![The surfer fills the picture, the wave is cut off](assets/art-direction/the-whole-wave-in-the-film/before.webp) | ![The same moment: the wall, the falling crest and the foam, and he goes into the barrel](assets/art-direction/the-whole-wave-in-the-film/after.webp) |

### The clean first wave on the phone

**On the page:** yes.

**The problem:** since version 1.8.0 a new player sees no instruments on his first wave, only one hint at a time. Two of the phones still showed five instruments and the speed.

**The decision:** the two small phones show the first wave as it is now: he paddles, then he is in the barrel. The hint speaks the language of the page. The large phone stays, it shows a wave of who plays already.

| Before | After |
|---|---|
| ![Two small phones with instruments in the corners](assets/art-direction/the-clean-first-wave-on-the-phone/before.webp) | ![Two small phones with the sea, the wave and one hint](assets/art-direction/the-clean-first-wave-on-the-phone/after.webp) |

### A title with a glitch

**On the page:** yes.

**The problem:** the game hides things, and nothing on the page made one want to look for them.

**The decision:** a joke before the end of the page dares one to find more than 200 glitches, and names none. The title itself is one: now and then its yellow words break in the teal of the wave and the red of the sunset. Who presses them has found the first. They have no [relief](#relief-on-what-can-be-clicked), so that one finds it by oneself. They stand still for who asked for less motion.

Before there was nothing in this place.

![Find the 200+ glitches scattered all over the game](assets/art-direction/a-title-with-a-glitch/after.webp)

### Nazaré late in the afternoon

**On the page:** yes, except how close the lens comes, replaced by [The whole wave in the film](#the-whole-wave-in-the-film). It replaces the main film of [Nazaré opens the page](#nazaré-opens-the-page).

**The problem:** the main film was grey, and had cameras the game does not have. The other films of the page were better to watch. A first trial for this one ended with his celebration, close to us: so close, it shows how weak the model is.

**The decision:** one wave late in the afternoon, with the sun in the water, and with the moves that few games have: a pigdog, an air, a floater and an air 360, for 8.9. Only the camera of the game on the fort, and its own lens that comes close. No barrel from inside, and no celebration from near.

| Before | After |
|---|---|
| ![A giant under a grey sky, behind the crowd](assets/art-direction/nazare-late-in-the-afternoon/before.webp) | ![The surfer goes into the barrel, the low sun in the wave](assets/art-direction/nazare-late-in-the-afternoon/after.webp) |

### Send the page to a friend

**On the page:** yes.

**The problem:** at the top "Share" was a small dark button among others, and at the end it was hidden under Play. Nothing invited to send the page to somebody.

**The decision:** a green button with the sign of WhatsApp, at the top in the place of "Share", and at the end in a part of its own under Play, with the title "Better with a friend." It opens WhatsApp with a sentence and the link ready. Green is for this alone, so that one knows without reading where it goes. The general share stands beside it at the end.

| | Before | After |
|---|---|---|
| The top | ![A small Share in the corner](assets/art-direction/send-the-page-to-a-friend/before-top.webp) | ![The green button beside the coffee](assets/art-direction/send-the-page-to-a-friend/after-top.webp) |
| The end | ![A small button under Play](assets/art-direction/send-the-page-to-a-friend/before-end.webp) | ![A yellow line, the title and the green button](assets/art-direction/send-the-page-to-a-friend/after-end.webp) |

The title over the buttons is gone since then: [Only the buttons at the end](#only-the-buttons-at-the-end).

### He reacts, and his wave travels

**On the page:** yes.

**The problem:** the surfer now takes each wave in his own way, a move can be sent as a video, and the first wave is guided. None of it was on the page.

**The decision:** the page never says that he has feelings, one sees it: the four surfers sit in the water, and each reacts in his own way. The video that the game itself makes stands upright in the part about the film. The first wave is promised in the loud voice under Play, at the top, and again at the end.

| | Before | After |
|---|---|---|
| The surfers | ![Four surfers standing still](assets/art-direction/he-reacts-and-his-wave-travels/before-surfers.webp) | ![One dances, one holds his head, one looks to heaven, one slaps the water](assets/art-direction/he-reacts-and-his-wave-travels/after-surfers.webp) |
| The video | none | ![The upright video beside its words](assets/art-direction/he-reacts-and-his-wave-travels/after-video.webp) |
| The first wave | ![Play and one promise](assets/art-direction/send-the-page-to-a-friend/before-top.webp) | ![Your first wave is a barrel.](assets/art-direction/send-the-page-to-a-friend/after-top.webp) |

The four surfers are gone since then, and the page says that he has a temper: [He has a temper](#he-has-a-temper).

The loud promise under Play is gone since then: [A quieter cover](#a-quieter-cover).

### Buy me a coffee

**On the page:** yes.

**The problem:** who likes the game had no way to thank its author. The first try, a small cup beside the shapes of [who made it](#who-made-it), was too shy.

**The decision:** a yellow button with a cup, first in the corner at the top and first in the footer. Yellow as Play, and smaller than Play, so that the game stays the first thing to press. On a phone the one at the top says only "Coffee". Both open a small framed page with the code of Pix, dark on white so that every bank can read it, and a button that copies the code for who pays with the same phone.

| | Before | After |
|---|---|---|
| The top | Share and the language only | ![The yellow button before Share](assets/art-direction/buy-me-a-coffee/after-top.webp) |
| The footer | ![The name and two shapes](assets/art-direction/buy-me-a-coffee/before-footer.webp) | ![The yellow button opens the footer](assets/art-direction/buy-me-a-coffee/after-footer.webp) |
| Opened | none | ![The code, the button that copies it, and Close](assets/art-direction/buy-me-a-coffee/after-open.webp) |

### Who made it

**On the page:** yes.

**The problem:** nobody could see who made the game, or write to the author.

**The decision:** "Made by Fagner Moura" with a heart, and beside it LinkedIn and GitHub as flat shapes in one red, stronger than the dark of the footer. Under the pointer they turn yellow. They have no [relief](#relief-on-what-can-be-clicked): they are the quiet end of the page.

| Before | After |
|---|---|
| ![The footer with the credits only](assets/art-direction/who-made-it/before.webp) | ![The name, a heart and the two shapes at the right](assets/art-direction/who-made-it/after.webp) |

### Regular, goofy and the pigdog

**On the page:** yes.

**The problem:** the player can now choose the front foot, and there is an eleventh move. The pigdog happens inside the barrel, where the lip hides it from the camera of the game.

**The decision:** the two stances are two pictures of the same wave at the same moment, with the feet in sight: once his chest looks at us, once his back. The film of the pigdog is taken from the front, before the mouth of the barrel and never from inside, so that one sees the hand on the rail and the knee on the deck.

| | Before | After |
|---|---|---|
| The surfer | ![The bodies only](assets/art-direction/regular-goofy-and-the-pigdog/before-surfer.webp) | ![Below the bodies the two stances](assets/art-direction/regular-goofy-and-the-pigdog/after-surfer.webp) |
| The move | none | ![The pigdog as the eighth of eleven, with its film](assets/art-direction/regular-goofy-and-the-pigdog/after-moves.webp) |

The two stances are gone since then: [The maker speaks for itself](#the-maker-speaks-for-itself).

### Nazaré opens the page

**On the page:** yes, except the main film, replaced by [Nazaré late in the afternoon](#nazaré-late-in-the-afternoon).

**The problem:** the main film was a wave of 9.7 at Cacimba do Padre. Nazaré, seen from the fort, with giants nearly all the time, is the beach that is like no other, and it was missing.

**The decision:** the main film is a giant of Nazaré, seen from behind the crowd and the red lighthouse. Nazaré is also the first of the beaches, which now stand two by two as in the game. The wave of 9.7 goes to the part about the mark, cut to its end, in the place of a still picture.

| | Before | After |
|---|---|---|
| The main film | ![One wave. 9.7.](assets/art-direction/nazare-opens-the-page/before-film.webp) | ![Nazaré. No small waves here.](assets/art-direction/nazare-opens-the-page/after-film.webp) |
| The beaches | ![Three in a row](assets/art-direction/nazare-opens-the-page/before-beaches.webp) | ![Four, two by two, Nazaré first](assets/art-direction/nazare-opens-the-page/after-beaches.webp) |
| The mark | ![A still picture of 8.5](assets/art-direction/nazare-opens-the-page/before-mark.webp) | ![The film of the 9.7](assets/art-direction/nazare-opens-the-page/after-mark.webp) |

### The wave is in charge

**On the page:** yes.

**The problem:** under "There is no trick button" the page spoke of keys and of the names of the moves. That the controls are few, and that the wave and the wind decide, was hard to see.

**The decision:** the title goes on with "The wave is in charge", in yellow, on lines of its own, so that it is the first thing one reads. Below it each part tells one thing: few controls, the force of the wave, the wind. The clips stay.

| Before | After |
|---|---|
| ![The title in one colour, above "You surf. The game names it."](assets/art-direction/the-wave-is-in-charge/before.webp) | ![The title goes on in yellow with "The wave is in charge"](assets/art-direction/the-wave-is-in-charge/after.webp) |

### Relief on what can be clicked

**On the page:** yes. **In the game:** no, this is a rule of the page alone.

**The problem:** a button and a label looked the same. The hours, which one can press, had the same dark stripe as the sizes of the waves, which one can only read, and the menu of the cover was words alone.

**The decision:** whatever can be pressed has a small relief: a line of light on its upper edge and a darker lower edge. *Play* and the other calls into the game are yellow, everything else is wine. Under the pointer it lights up, under the finger it goes down, and the chosen one of a list stays down. Labels stay flat. Links in running text are underlined.

| Before | After |
|---|---|
| ![The cover: its menu is words alone](assets/art-direction/relief-on-what-can-be-clicked/before-cover.webp) | ![The cover: each word of the menu stands on a small raised plate](assets/art-direction/relief-on-what-can-be-clicked/after-cover.webp) |
| ![On a phone: flat menu, moves, hours and Play](assets/art-direction/relief-on-what-can-be-clicked/before-phone.webp) | ![On a phone: menu, moves, hours and Play with relief](assets/art-direction/relief-on-what-can-be-clicked/after-phone.webp) |

### Made for the phone first

**On the page:** yes.

**The problem:** most people come with a phone in the hand. They saw the wide pictures of the computer made small, with a tiny surfer, learned the moves with keys they do not have, and read about the phone only near the end.

**The decision:** on an upright screen films and pictures are square and cut close to the surfer. The moves show the buttons under the thumbs, drawn by the game itself. The phone stands right after the main film, on every screen, and the keyboard near the end.

| Before | After |
|---|---|
| ![Small wide pictures](assets/art-direction/made-for-the-phone-first/before.webp) | ![Square pictures close to the surfer, and the phone with its three controls](assets/art-direction/made-for-the-phone-first/after.webp) |

### The page is the opening screen of the game

**On the page:** yes.

**The problem:** the game had no page, so there is no picture of before.

**The decision:** the page opens with the cover of the game, and the menu of the cover is the menu of the page. Below it stands one wave of 9.7 without a cut, under the dark blue band of the mark. Everything else follows in the frames, the yellow plates and the letters of the game, in front of the bay at sunset.

![The whole page, from the cover to the last call](assets/art-direction/the-page-is-the-opening-screen-of-the-game/page.webp)
