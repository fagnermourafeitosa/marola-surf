<p align="center">
  <img src="assets/brand/marola.svg" alt="Marola" width="420">
</p>

The landing page of **Marola**, a surfing game for the browser where the wave, the wind and your weight decide what happens. There is no trick button.

**[See the page](https://marola.online/)** · **[Play it](https://marola.xokepoint.com)**

## State

The page is published: <https://marola.online/>, in Portuguese at <https://marola.online/pt/>. [Specification 001](specs/001-2026-12-26-page-of-the-game.md) says what it is.

## See it

It needs Node.js and nothing else. `dist/` is written anew each time and is not in git.

```bash
node build-page.mjs && python3 -m http.server 4173 -d dist
```

English is at `http://localhost:4173/`, Portuguese at `http://localhost:4173/pt/`. The open roadmap is at `roadmap/` below each; the player reads *Surf report* there, in Portuguese *Boletim*. A push to `master` publishes it.

## Where things are

| Folder | What it holds |
|---|---|
| [`page/`](page) | the page: its words in both languages (`page-markup.mjs`), its look, its little JavaScript, and the moves as the game teaches them (`moves-of-the-game.json`); the open roadmap (`roadmap-markup.mjs`), whose releases are in `roadmap-entries.mjs`; and what both have in common (`shared-parts.mjs`) |
| [`build-page.mjs`](build-page.mjs) | writes the page in both languages into `dist/` |
| [`assets/`](assets) | what the page shows: logo, cover, beaches, films, pictures, the picture of a shared link |
| [`docs/ART_DIRECTION.md`](docs/ART_DIRECTION.md) | the design system and the decisions about the look |
| [`specs/`](specs) | the specifications |
| [`AGENTS.md`](AGENTS.md) | the rules of the page and of the work |

## Open Roadmap

**Every release is a launch: an advertisement, not a list.** The entries are in [`page/roadmap-entries.mjs`](page/roadmap-entries.mjs), the newest on top. A release goes in with the deploy of a *major* or *minor* version of the game. Everything else goes in when the author says so.

A launch has a headline, one paragraph, one button and one picture:

* **It sells what the player is going to live, and speaks to him.** Of all that is new it picks the one or two strongest things. The rest is not named.
* **The headline** has up to six words, with a promise or a dare.
* **The paragraph** has two to four short sentences, with verbs that tell him what to do: paddle, drop in, stay.
* **The button** has words of its own. For a beach it opens that beach: `opens: '/?beach=<slug>'`.
* **The picture** comes from the running game, without its signs, in `assets/launches/`: wide, and once more square with `-square` at the end of its name. The author sees it before it is published.
* **It never reveals a mechanic of the game**: no rule, no key, no condition, no what happens if. The player finds out. It does not describe the scenery either, and it says only what is true. This holds for releases and proposals, in both languages.

| Right | Wrong | Why |
|---|---|---|
| **Arpoador: the night is yours.** Surfing in Rio was born here, and the next wave is yours. Paddle, drop in and ride it as far as it goes. Getting dark? Stay. | **A new beach: Arpoador.** With the great rock and the Dois Irmãos. | it describes the scenery |
| **Feel the wave.** The wave is in your fingers. Paddle, stand up and feel the board answer. | **Improved gameplay.** The board answers sooner to the keys. | it explains |
| **Come closer.** Now the wall grows right in front of you. | **Surfing fills the screen.** On a computer and on a phone. | nobody wants to play because of it |

**There are always 10 launches on the page.** A new one comes in, pushes the others down, and the last one leaves. The author says which place it takes. The lines do not count.

A release without the strength of a launch is one line at the end of the page: version, day and title. A proposal is a launch without version, day and button.

### Top or List

**A new launch always takes the top of the page, and the one before it moves down.** It also takes the card on the cover of the first page, by itself. The page does not compare them, so somebody has to judge. **The author decides, every time.** Whoever writes the entry only suggests, "top" or "list", with the reason in one line, and waits for the answer.

The question: **would somebody who has already played open the game again today because of this?**

| Top | List |
|---|---|
| a new place to surf: Arpoador, Itaúna, Nazaré | a detail of the surfer: wet hair, a face that lives |
| it changes what one feels on the wave: Feel the wave, Come closer | more of what was there: ten more ways to wear it, choose your board |
| one wants to tell a friend: There is a shark, She is here, Clip that! | only who plays already notices it: now you see your level change |

* When the headline is strong only because it exaggerates, it is list.
* When a release brings several things, the strongest one decides.
* When in doubt, list: a weak launch takes a strong one from the top, a line takes nobody.

## Specifications

| ID | Specification | Date | Status |
|---|---|---|---|
| 001 | [Page of the Game](specs/001-2026-12-26-page-of-the-game.md) | 2026-12-26 | Implemented |
| 002 | [The Wave Is in Charge](specs/002-2026-12-26-the-wave-is-in-charge.md) | 2026-12-26 | Implemented |
| 003 | [Nazaré Opens the Page](specs/003-2026-12-27-nazare-opens-the-page.md) | 2026-12-27 | Implemented |
| 004 | [Buy Me a Coffee](specs/004-2026-12-27-buy-me-a-coffee.md) | 2026-12-27 | Implemented |
| 005 | [He Reacts, and His Wave Travels](specs/005-2026-12-27-he-reacts-and-his-wave-travels.md) | 2026-12-27 | Implemented |
| 006 | [The Clean First Wave, and the Glitches](specs/006-2026-12-27-clean-first-wave-and-the-glitches.md) | 2026-12-27 | Implemented |
| 007 | [One Session in the Game](specs/007-2026-12-27-one-session-in-the-game.md) | 2026-12-27 | Implemented |
| 008 | [Sharing in One Press, and the Credits](specs/008-2026-12-27-sharing-in-one-press-and-the-credits.md) | 2026-12-27 | Implemented |
| 009 | [One Wording for WhatsApp](specs/009-2026-12-27-one-wording-for-whatsapp.md) | 2026-12-27 | Implemented |
| 010 | [He Has a Temper of His Own](specs/010-2026-12-27-he-has-a-temper-of-his-own.md) | 2026-12-27 | Implemented |
| 011 | [The Maker Speaks for Itself](specs/011-2026-12-27-the-maker-speaks.md) | 2026-12-27 | Implemented |
| 012 | [A Quieter Cover](specs/012-2026-12-27-quiet-cover.md) | 2026-12-27 | Implemented |
| 013 | [Only the Buttons at the End](specs/013-2026-12-27-only-the-buttons-at-the-end.md) | 2026-12-27 | Implemented |
| 014 | [The Way In on a Phone](specs/014-2026-12-27-way-in-on-a-phone.md) | 2026-12-27 | Implemented |
| 015 | [Three Levels, and None Is Easy](specs/015-2026-12-27-levels.md) | 2026-12-27 | Implemented |
| 016 | [Nothing Under Play](specs/016-2026-12-27-nothing-under-play.md) | 2026-12-27 | Implemented |
| 017 | [The Giant with the Board of Brazil](specs/017-2026-12-27-giant-with-the-brazil-board.md) | 2026-12-27 | Implemented |
| 018 | [Pick Your Board](specs/018-2026-12-27-pick-your-board.md) | 2026-12-27 | Implemented |
| 019 | [Tell Me the Next Beach](specs/019-2026-12-28-tell-me-the-next-beach.md) | 2026-12-28 | Implemented |
| 020 | [Mobile Is Being Optimized](specs/020-2026-12-28-mobile-is-being-optimized.md) | 2026-12-28 | Implemented |
| 021 | [How Far They Go](specs/021-2026-12-28-how-far-they-go.md) | 2026-12-28 | Implemented |
| 022 | [Open Roadmap](specs/022-2026-12-28-open-roadmap.md) | 2026-12-28 | Implemented |
| 023 | [Every Release Is a Launch](specs/023-2026-12-29-every-release-is-a-launch.md) | 2026-12-29 | Implemented |
| 024 | [A Challenge Goes On to the Game](specs/024-2026-12-30-a-challenge-goes-on-to-the-game.md) | 2026-12-30 | Implemented |
| 025 | [New Sea on the Page](specs/025-2026-12-30-new-sea-on-the-page.md) | 2026-12-30 | Implemented |
| 026 | [The Tube Spits on the Page](specs/026-2026-12-30-the-tube-spits-on-the-page.md) | 2026-12-30 | Implemented |
| 027 | [Every Tube Spits](specs/027-2026-12-30-every-tube-spits.md) | 2026-12-30 | Implemented |
| 028 | [Pipeline Looks Out to Sea](specs/028-2026-12-30-pipeline-looks-out-to-sea.md) | 2026-12-30 | Implemented |
| 029 | [Who Sends It On, and Who Helps](specs/029-2026-12-31-who-sends-it-on-and-who-helps.md) | 2026-12-31 | Implemented |
| 030 | [The Phone Comes Third](specs/030-2026-12-31-the-phone-comes-third.md) | 2026-12-31 | Implemented |
| 031 | [A Mark That Is Earned](specs/031-2026-12-31-a-mark-that-is-earned.md) | 2026-12-31 | Implemented |
| 032 | [The Wave on the Cover](specs/032-2026-12-31-the-wave-on-the-cover.md) | 2026-12-31 | Implemented |
| 033 | [Play With Your Thumbs](specs/033-2027-01-01-play-with-your-thumbs.md) | 2027-01-01 | Implemented |
