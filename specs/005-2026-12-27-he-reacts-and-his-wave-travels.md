# Specification: He Reacts, and His Wave Travels

- **Specification ID**: 005
- **Date**: 2026-12-27
- **Slug**: he-reacts-and-his-wave-travels
- **Status**: Implemented
- **Related Specification**: [001 — Page of the Game](001-2026-12-26-page-of-the-game.md), [003 — Nazaré Opens the Page](003-2026-12-27-nazare-opens-the-page.md). This one replaces the end of the main film of 003.
- **Art Direction**: [Nazaré late in the afternoon](../docs/ART_DIRECTION.md#nazaré-late-in-the-afternoon), [Send the page to a friend](../docs/ART_DIRECTION.md#send-the-page-to-a-friend), [He reacts, and his wave travels](../docs/ART_DIRECTION.md#he-reacts-and-his-wave-travels).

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
2. **(user)** The first trial ended the main film with his celebration, close to us. The user saw it and did not want it: so close, it shows how weak the model is. He is seen reacting in the picture of the four surfers.
3. **(user)** The main film is a new wave at Nazaré, late in the afternoon, with a pigdog, an air, a floater and an air 360. No barrel from inside. It is one wave of 4 metres with a mark of 8.9, cut from five parts of it, 26 seconds.
4. **(user)** Only cameras of the game: the one on the fort, and its own lens that comes close. The camera never leaves the fort.
5. **(small choice)** The logo comes in the last second, below the mark and clear of the button.
6. **(proposal)** The words beside the film and its description for a screen reader name what this wave has, in both languages. They no longer say that the game surfed it by itself.
7. **(proposal)** The picture of the four surfers is the trial the user has seen, wide and for an upright screen. Its description tells what each one does. The words beside it stay.

### His wave travels

8. **(proposal)** The video on the page is one the game itself has made, by its own button "Share", not a copy of its look. One wave is ridden for it.
9. **(proposal)** It is an air at Cacimba do Padre, with the Morro do Pico behind. An air 360 was planned, but the wave that was ridden had this one. The film of a barrel could show it from inside, which the user does not want.
10. **(small choice)** The words that the player writes into it are "Look at this one!" in English and "Olha essa!" in Portuguese. There is one video for each language, since the words of the game in it follow the language of the player.
11. **(proposal)** It stands upright, 9:16, beside the words on a wide window and below them on a phone. It loads and plays as every film of the page: without sound, only when it comes into view, and still for who asked for less motion.
12. **(small choice)** The words of this part, after those of today:
    - *English*: title "Send your wave", text "Save the move and the game makes an upright video of it, with sound and with your words. Then it is yours to send."
    - *Portuguese*: title "Mande a sua onda", text "Salve a manobra e o jogo faz um vídeo dela, em pé, com som e com as suas palavras. Aí é só mandar."
13. **(user)** The page itself is sent to a friend on WhatsApp, as a link, from the top and from the end. The button opens WhatsApp with a sentence and the address of the page in the language of the visitor, and he picks the friend. At the top it takes the place of "Share". At the end it has its own part under "Play", with the title "Better with a friend." / "Com amigo é melhor.", and the general share stands beside it. The words about the video still name no app: sending it from a real phone has not been confirmed yet.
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
21. **(proposal)** Everything is recorded from version 1.7.0, with as few more waves as possible. It took 6, and 10 more to find the wave of the main film.

---

## Testing Decisions

- Both languages at 1440×900, 1024×768 and on a simulated phone of 390×844, without an error in the console, before and after the publication.
- The main film is watched to its end, wide and square: he is not covered, and the step from the old rides to the new ones does not show another surfer or another light.
- The shared video is the file the game handed over. It is only made smaller for the page.
- The first wave is checked in the published game, as a new visitor who comes from "Play" and from "Drop in": it is the guided barrel.
- The weight of the page before and after, with no film in view.

---

## Acceptance Criteria

- [x] 1. The main film shows a pigdog, an air, a floater and an air 360 at Nazaré late in the afternoon, only with the cameras of the game, wide and square, in under 30 seconds and not heavier than the one of today.
- [x] 2. The four surfers react in the picture, wide and square.
- [x] 3. No word on the page announces emotions or temperaments.
- [x] 4. A video made by the game plays in the part about the film, in the language of the page.
- [x] 5. The first wave is promised at the top and at the end, and the promise is true in the published game.
- [x] 6. The user approved the look, and the decisions are in `docs/ART_DIRECTION.md`, with pictures before and after.
- [x] 7. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.
- [x] 8. A visitor can send the page to a friend on WhatsApp from the top and from the end, with the link in his language.

---

## Out of Scope

- Sound on the page.
- The picture of a shared link: it stays as it is.
- Any change of the game.

---

## Further Notes

The trials the user has seen are kept in `work/`, which Git ignores: `nazare-reaction.mp4`, `nazare-reaction-square.mp4`, `surfers-react.webp` and `surfers-react-square.webp`.
