# Specification: He Reacts, and His Wave Travels

- **Specification ID**: 005
- **Date**: 2026-12-27
- **Slug**: he-reacts-and-his-wave-travels
- **Status**: Waiting Approve
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), [003 — Nazaré Opens the Page](003-2026-12-27-nazare-opens-the-page.md). This one replaces the end of the main film of 003.
- **Art Direction**: the decisions are written into [`docs/ART_DIRECTION.md`](../docs/ART_DIRECTION.md) when the user approves the page.

---

## Context & Background

The page shows the game up to version 1.3.0. The published game is at 1.7.0. Since then:

- the surfer has a temperament, a face that moves, and answers to his falls and his marks (1.5.0 and 1.7.0);
- a saved move is a video with sound, and the game makes an upright one to share (1.5.0);
- the first wave of a new player is a barrel, and the game guides him through it to the end (1.4.0 and 1.6.0).

---

## Problem Statement

### 1. The surfer on the page feels nothing

In the main film he is a small figure on a large wave, and it ends before his mark. In the picture of the four surfers they only stand there.

### 2. Nobody learns that a wave can be sent to a friend

The part about the film says only that the best waves are kept in the gallery.

### 3. Who has never played does not know that it is easy to begin

The page shows giants, barrels and airs. Nothing says that the game helps with the first wave.

---

## Solution

1. **The main film ends with him.** The same wave at Nazaré goes on: he hits the lip, flies, falls, gets 8.6, and dances and shouts in front of the camera.
2. **The four surfers react.** The same four, now sitting on their boards in the water: one dances, one has his hands on his head, one complains to heaven, one slaps the water.
3. **A video made by the game stands in the part about the film**, upright, as a friend would receive it, with a few words that say what it is.
4. **The first wave is promised beside the button "Play"**, at the top and at the end of the page.

---

## Practical Gains

1. **Somebody to care about**:
   - *Before*: a surfer far away.
   - *Now*: his face, at the end of the first film one sees.
2. **A reason to send it on**:
   - *Before*: "keep the best ones in your gallery".
   - *Now*: the very video that arrives at a friend.
3. **Less fear of the first wave**:
   - *Before*: nothing.
   - *Now*: "Your first wave is a barrel."

---

## User Stories

- [x] 1. As a visitor, I want to see how he takes his wave, so that I want to know what he does with mine.
- [x] 2. As a visitor, I want to see that the surfers are different people, not only different clothes.
- [x] 3. As a player, I want to know that I can send my wave to a friend, and what he will see.
- [x] 4. As somebody who has never played, I want to know that the game helps me at the beginning.
- [x] 5. As a visitor on a phone, I want all of this made for an upright screen.

---

## Implementation Decisions

### He reacts

1. **(user)** The page never says that he has emotions or a temperament. It is only seen. No new part, title or sentence about it.
2. **(user)** The reaction is in the main film.
3. **(proposal)** The film is the trial the user has seen: 29.2 seconds, the rides of the film of today without the tail slide, then the lip, the air, the fall, the mark and the dance. It stays under 30 seconds. The tail slide is still in the list of the mark, and has its own film in the list of the moves.
4. **(proposal)** At the end the camera stands in front of him, on the water. The one of the game shows him from the side. The shouts of the crowd and the change of picture are left out there, because they cover him. His movement, his face and his mark are those of the game.
5. **(small choice)** The logo stands small in the lower right corner in the last second, so that it does not cover him.
6. **(proposal)** The words beside the film stay. Its description for a screen reader tells the new end, in both languages.
7. **(proposal)** The picture of the four surfers is the trial the user has seen, wide and for an upright screen. Its description tells what each one does. The words beside it stay.

### His wave travels

8. **(proposal)** The video on the page is one the game itself has made, by its own button "Share", not a copy of its look. One wave is ridden for it.
9. **(proposal)** It is an air at Cacimba do Padre, with the Morro do Pico behind. An air 360 was planned, but the wave that was ridden had this one. The film of a barrel could show it from inside, which the user does not want.
10. **(small choice)** The words that the player writes into it are "Look at this one!" in English and "Olha essa!" in Portuguese. There is one video for each language, since the words of the game in it follow the language of the player.
11. **(proposal)** It stands upright, 9:16, beside the words on a wide window and below them on a phone. It loads and plays as every film of the page: without sound, only when it comes into view, and still for who asked for less motion.
12. **(small choice)** The words of this part, after those of today:
    - *English*: title "Send your wave", text "Save the move and the game makes an upright video of it, with sound and with your words. Then it is yours to send."
    - *Portuguese*: title "Mande a sua onda", text "Salve a manobra e o jogo faz um vídeo dela, em pé, com som e com as suas palavras. Aí é só mandar."
13. **(proposal)** The words do not name an app or a phone. Sending from the share sheet of a real phone has not been confirmed yet.
14. **(proposal)** The picture of the choice, `replay-choice`, is compared with the published game. When the game looks different there, it is taken again.

### The first wave

15. **(small choice)** At the top, below "Play", above the promise that is there: "Your first wave is a barrel." / "Sua primeira onda já é um tubo."
16. **(small choice)** At the end, below "Your wave is coming.": "The first one is a barrel: the game shows you what to press and waits for you. Free, in the browser." / "A primeira já é um tubo: o jogo mostra o que apertar e espera por você. De graça, no navegador."
17. **(proposal)** The surfer, the logo and the items of the menu stay as they are.

### What had to move

18. **(small choice)** The button that stops the main film goes to its lower left corner: in the upper right one it covered his mark.
19. **(small choice)** The menu of the cover stands a little lower, so that the new line has room below "Play".

### For all of it

20. **(user)** Nothing is published before the user has seen the finished page and said yes.
21. **(proposal)** Everything is recorded from version 1.7.0, with as few more waves as possible. It took 6.

---

## Testing Decisions

- Both languages at 1440×900, 1024×768 and on a simulated phone of 390×844, without an error in the console, before and after the publication.
- The main film is watched to its end, wide and square: he is not covered, and the step from the old rides to the new ones does not show another surfer or another light.
- The shared video is the file the game handed over. It is only made smaller for the page.
- The first wave is checked in the published game, as a new visitor who comes from "Play" and from "Drop in": it is the guided barrel.
- The weight of the page before and after, with no film in view.

---

## Acceptance Criteria

- [x] 1. The main film ends with his mark and his reaction, wide and square, in under 30 seconds and not heavier than the one of today.
- [x] 2. The four surfers react in the picture, wide and square.
- [x] 3. No word on the page announces emotions or temperaments.
- [x] 4. A video made by the game plays in the part about the film, in the language of the page.
- [x] 5. The first wave is promised at the top and at the end, and the promise is true in the published game.
- [ ] 6. The user approved the look, and the decisions are in `docs/ART_DIRECTION.md`, with pictures before and after. *Missing: the user has not seen the finished page yet.*
- [x] 7. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- Sound on the page.
- The picture of a shared link: it stays as it is.
- Any change of the game.

---

## Further Notes

The trials the user has seen are kept in `work/`, which Git ignores: `nazare-reaction.mp4`, `nazare-reaction-square.mp4`, `surfers-react.webp` and `surfers-react-square.webp`.
