# Specification: The Clean First Wave, and the Glitches

- **Specification ID**: 006
- **Date**: 2026-12-27
- **Slug**: clean-first-wave-and-the-glitches
- **Status**: Implemented
- **Related Specification**: [005 — He Reacts, and His Wave Travels](005-2026-12-27-he-reacts-and-his-wave-travels.md), which promises the first wave on the page.
- **Art Direction**: [The whole wave in the film](../docs/ART_DIRECTION.md#the-whole-wave-in-the-film), [The clean first wave on the phone](../docs/ART_DIRECTION.md#the-clean-first-wave-on-the-phone), [A title with a glitch](../docs/ART_DIRECTION.md#a-title-with-a-glitch).

---

## Context & Background

Since version 1.8.0 the first wave of a new player has a clean screen: nothing in the corners, and one hint at a time. The part "In your pocket" shows paddling and the barrel on a phone with the screen of before.

The user also wants a joke on the page that provokes who reads it: more than 200 glitches, spread all over the game.

---

## Problem Statement

1. Two pictures of the phone show five instruments and a speed that a new player does not see on his first wave.
2. Nothing on the page makes one curious about what is hidden in the game.

---

## Solution

1. The two pictures are taken again, on the first wave of the published game.
2. A small part before the end of the page dares the visitor to find the glitches, and does not say what they are.

---

## User Stories

- [x] 1. As a visitor on a phone, I want to see the screen I will get when I press "Play".
- [x] 2. As a visitor, I want to laugh, and to want to find what is hidden.

---

## Implementation Decisions

1. **(user)** The page shows the first wave as it looks now.
2. **(proposal)** Paddling comes first and the barrel second, as they do on the wave. The large picture stays: it is a wave of who plays already, with all instruments, and that has not changed.
3. **(proposal)** The hint in the picture speaks the language of the page, so there is one picture for each.
4. **(user)** The joke: "find the more than 200 glitches scattered all over the game". It does not reveal them.
5. **(user)** The words:
   - *English*: "Find the 200+ glitches scattered all over the game." "Some are secrets. Some are plain bugs (left in on purpose, lol). The fun is telling which is which."
   - *Portuguese*: "Descubra os mais de 200 glitches espalhados pelo jogo." "Uns são segredo. Outros são erro mesmo (deixados propositalmente kk). A graça é descobrir qual é qual."
6. **(proposal)** The title itself has a glitch: now and then it breaks in the colours of the sunset and of the wave. Who presses it finds the first one: "That was an easy one. More than 199 to go." / "Esse foi fácil. Faltam mais de 199." It does not look like a button, so that it is found. It stands still for who asked for less motion.
7. **(proposal)** No secret of the game is named, shown or hinted at. The number is a joke, nobody has counted.
8. **(user)** The main film shows the whole scene, not only the surfer. In the film of 005 every move was so close that one did not see the wave.
9. **(proposal)** It is the same wave at Nazaré, with the camera on the fort. The film opens and ends as the game shows it, with the crowd, the lighthouse and the sun. Between them the lens of the game takes in the whole wave, and comes a little nearer only for the air 360. The lens shows more of the wave than it does in the game, where it comes close to his face.

---

## Acceptance Criteria

- [x] 1. The two pictures come from the first wave of the published game, in the language of the page.
- [x] 2. The part about the glitches is on both pages, and names no secret.
- [x] 3. The title answers to a press, with a finger, a mouse and the keyboard, and stands still for who asked for less motion.
- [x] 4. Both languages on a wide window and on a simulated phone, without an error in the console.
- [x] 5. The main film shows the whole wave in every move, wide and square, in under 30 seconds and not heavier than the one before.
- [x] 6. The user approved the look, and the decisions are in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- A change of the game.
- A list or a counter of the glitches one has found.
