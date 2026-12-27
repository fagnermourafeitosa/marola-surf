# Specification: He Has a Temper of His Own

- **Specification ID**: 010
- **Date**: 2026-12-27
- **Slug**: he-has-a-temper-of-his-own
- **Status**: In Progress
- **Related Specification**: [005 — He Reacts, and His Wave Travels](005-2026-12-27-he-reacts-and-his-wave-travels.md). This one replaces its decisions 1 and 7: the page now says that he has a temper, and the picture of the four surfers goes.
- **Art Direction**: none yet. The decision is written when the user approves the look.

---

## Context & Background

The published game is at 1.11.0. In it a surfer is hot-headed, cool or a clown. His temper shows in how he takes a fall, a lost wave and a good mark, and since 1.11.0 also in what he does while nobody plays.

---

## Problem Statement

### 1. The page describes his body and not him

"Make him yours" speaks of skin, hair, clothes, weight, height and the front foot. It says nothing about his temper, which the player chooses in the same place of the game.

### 2. The picture shows reactions that nobody can read

The four surfers react, but nothing says why each one does it. None of them is the cool one.

---

## Solution

1. **His temper opens the part "Make him yours",** before the body.
2. **Three surfers, one for each temper,** each with his reaction in a picture and one line of words.
3. **One line about what he does when nobody plays,** with one example only.

---

## Practical Gains

1. **Somebody, not a doll**:
   - *Before*: a list of what he looks like.
   - *Now*: three characters, and one wants to choose one.
2. **A reason to look for more**:
   - *Before*: nothing says that he does anything by himself.
   - *Now*: one example, and the rest is to be found in the game.

---

## User Stories

- [ ] 1. As a visitor, I want to see that the surfers have tempers, so that I want to know which one is mine.
- [ ] 2. As a visitor, I want to understand each temper from its picture, before I read.
- [ ] 3. As a player, I want the page to leave me something to discover.
- [ ] 4. As a visitor on a phone, I want the three one below the other, without small letters.

---

## Implementation Decisions

1. **(user)** The subject is that the surfers have a temper now.
2. **(user)** One example of what he does while nobody plays, and no more. The rest is for the player to find: neither the page nor this repository names it.
3. **(user)** More of this is coming to the game. So this part is built to be changed: a new example or a new line takes the place of an old one, without a new part of the page.
4. **(proposal)** It has no title of its own in the size of a part. "Make him yours" stays, and the temper is its first subject.
5. **(proposal)** The words:

   | | English | Portuguese |
   |---|---|---|
   | Line above | He has a temper of his own. | Ele tem gênio. |
   | Hot-headed / Esquentado | loses the wave and takes it out on the water. | perde a onda e desconta na água. |
   | Cool / Tranquilo | wiped out? He shrugs and waits for the next one. | caiu? Dá de ombros e espera a próxima. |
   | Clown / Palhaço | falls and laughs at himself. When he lands it, he dances. | cai e ri dele mesmo. Acertou, dança. |
   | Line below | Walk away from the game and he finds something to do. Sometimes he pulls a newspaper out of his pocket. | E se você largar o jogo, ele arruma o que fazer. Tem hora que puxa um jornal do bolso. |

6. **(user)** "Tranquilo", also where the game says "Frio": it is the better word. **(small choice)** "Walk away from the game", not "from the keyboard": on a phone there is none.
7. **(proposal)** Three pictures from the published game, the same light, sea and size: the hot-headed one slaps the water, the cool one shrugs, the clown dances. Three different surfers, so that the picture still shows how different they can look.
8. **(proposal)** They are taken with the camera that the game itself uses when he reacts. No camera is invented.
9. **(proposal)** They stand in the same frames as the two stances further down: side by side on a wide window, one below the other on a phone.
10. **(proposal)** They take the place of the picture of the four surfers.
11. **(proposal)** The newspaper is only told, not shown: with the camera of the game he is a small dot in the sea at Nazaré, and a joke that has to be looked for is none.
12. **(proposal)** The body, the stances and all other parts of the page stay as they are.

---

## Testing Decisions

- Each temper is checked in the published game: the reaction on the picture is one that this temper really has.
- Both languages at 1440×900, 1024×768 and on a simulated phone of 390×844, without an error in the console.
- The weight of the page before and after.
- Not more than 50 waves for all three pictures together. A wave is ridden only where a picture needs one.

---

## Acceptance Criteria

- [ ] 1. The part "Make him yours" opens with the three tempers, each with a picture and one line.
- [ ] 2. The pictures come from the published game and its own camera, and each shows a reaction of that temper.
- [ ] 3. The newspaper is the only example of what he does while nobody plays, on the page and in this repository.
- [ ] 4. Both languages say the same, and each picture has a text that says what is in it.
- [ ] 5. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.
- [ ] 6. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`, with pictures before and after.

---

## Out of Scope

- A film of him while nobody plays.
- The part about the glitches: it stays as it is.
- Any change of the game.
