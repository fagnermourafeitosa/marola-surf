# Specification: Page of the Game

- **Specification ID**: 001
- **Date**: 2026-12-26
- **Slug**: page-of-the-game
- **Status**: Implemented
- **Related Specification**: none
- **Art Direction**: none yet. The look of the page gets its decision when the user approves it.

---

## Context & Background

The game runs at <https://marola.xokepoint.com>. The only text that presents it is the README of its repository, which is private. That README does two jobs: it shows the game to who wants to play, and explains the code to who wants to change it.

---

## Problem Statement

### 1. The game has no page to share

Who hears about Marola finds the game itself or nothing. No link shows what it is before one plays.

### 2. What players need stands among the code

Moves, marks, beaches and controls are explained in a file that players cannot open.

---

## Solution

1. **One page** that presents the game and makes people want to play and share it.
2. **It looks like the game**: the cover, the letters, the yellow plate, the dark frames.
3. **It shows the game in motion**: one great wave as its main film, and short clips.
4. **It takes over the part for players** from the README of the game, which keeps only the technical part.

---

## Practical Gains

1. **Reach**:
   - *Before*: no page, and no picture when somebody shares a link.
   - *Now*: a link with picture and title, a film, and a button that leads into the water.

---

## User Stories

- [x] 1. As a visitor, I want to see at once what the game looks like in motion.
- [x] 2. As a visitor, I want one click from the page into the game.
- [x] 3. As a visitor, I want to read the page in English or in Portuguese.
- [x] 4. As a visitor, I want to share the page, and my friends to see a strong picture in the message.
- [x] 5. As a visitor on a phone, I want the whole page to work with one thumb.
- [x] 6. As a player, I want to look up a move, its line on the wave and its keys.
- [x] 7. As a player, I want to know how the mark is made, what the hour and the weather do, and how a move is saved.

---

## Implementation Decisions

Each decision says who made it: **(user)**, **(market practice)** with its source, **(proposal)**, which the user approves with this specification, or **(small choice)**, which one line can change later.

### Where it lives

1. **(user)** A repository of its own, `marola-surf`, apart from the game. Address: `https://fagnermourafeitosa.github.io/marola-surf/`.
2. **(user)** It is private until the page is approved. GitHub Pages on a free account [needs a public repository](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
3. **(proposal)** One source for both languages, with a small script that writes the two pages. GitHub Actions publishes them.

### What is on it

4. **(user)** One single, simple page.
5. **(proposal)** The menu of the cover is the menu of the page: *Play* leads to the game, the others lead down to their part.
6. **(proposal)** The order: cover, main film, "There is no trick button", beaches, surfer, moves, sizes of the waves and the giant, hour and weather, mark, replay, controls and phone, credits.
7. **(proposal)** The moves work as on the page of the moves in the game: the list on the left, the line on the wave and the keys on the right.
8. **(user)** The text comes from the README of the game. It is shorter here, and the long tables stand inside the frames.
9. The page only links to the game. It does not run it inside itself **(user)**.

### Pictures and films

10. **(user)** The page has to excite and to be shared. That decides which pictures go in.
11. **(user)** Main film: one great big wave, with a mark of about 9 and not a 10, and with all the moves.
12. **(proposal)** The recorded wave is at Cacimba do Padre, 4.7 m high, with a mark of 9.7: three floaters, a barrel of 7 s, an off the lip and a kickout, 49 s without sound. It has no carve, air, air 360, 360, cutback or tail slide. The clips and pictures show those, instead of the main film.
13. **(user)** New pictures with impact. The best of the README may stay, not all have to be new.
14. **(user)** Short clips without sound, among them barrel, air, off the lip and giant. Everything else is a still picture.
15. The rider of the demo of the game surfs for the films, with the keys of a player. The recording drives the running game from outside.
16. **(proposal)** The main film also as an upright cut for the social networks, delivered as a file. It is not on the page.
17. **(proposal)** Films load when they come into view, and stand still for who asked the system for less motion.

### How it looks

18. **(user)** The design system is the one of the game: [Design System](../docs/ART_DIRECTION.md#design-system).

### Sharing and languages

19. **(market practice)** One main button on the first screen, *Play* / *Jogar* ([Xsolla](https://www.xsolla.com/blog/elements-of-a-video-game-landing-page)).
20. **(market practice)** Title, text and share picture of 1200×630 in the head of the page ([Open Graph](https://ogp.me)).
21. **(proposal)** A share button that opens the sharing of the system, and copies the link where there is none.
22. **(market practice)** Each language has its own address, English at `/` and Portuguese at `/pt/`, with a link between them and no automatic change ([Google](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)).

### The README of the game

23. **(user)** It keeps only the technical part, and links to the page. That change is made in the repository of the game, once the page is published, so that no text is missing in between.
24. **(user)** Most people come with a phone in the hand, so the page is made for it first. The phone stands right after the main film, on every screen, and no longer near the end. On an upright screen the films and pictures are square and cut close to the surfer, and the moves show the buttons under the thumbs instead of keys. This prevails over the order in decision 6.
25. **(user)** Whatever can be clicked has a small relief, on this page alone: [Relief on what can be clicked](../docs/ART_DIRECTION.md#relief-on-what-can-be-clicked).

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence.

- The page in both languages at 1440×900, 1024×768 and a simulated phone at 390×844, with the mouse and with the keyboard alone, without an error in the console.
- Every link, *Play* included.
- With less motion switched on in the system, no film runs by itself.
- The first screen loads at most 1 MB, films not counted. No clip is larger than 3 MB.
- After publication: the page answers, and the share picture can be reached at its full address.
- No more than 50 waves for all films together. The main film has used 45 of them, so 5 are left for the clips.

---

## Acceptance Criteria

- [x] 1. The page shows cover, main film, clips and every part of decision 6, in both languages.
- [x] 2. The user approved the main film.
- [x] 3. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 4. *Play* opens the game.
- [x] 5. A shared link has title, text and picture.
- [ ] 6. The checks of Testing Decisions ran. *Missing: those after the publication.*
- [x] 7. Neither the files nor the history hold something internal of the game.
- [ ] 8. The README of the game holds only its technical part and links to the page. *Missing: it is cut after the publication.*

---

## Out of Scope

- Changes in the game.
- A domain of its own for the page.
- Counting the visits of the page.
- Posting in social networks.
- Sound in the clips.
