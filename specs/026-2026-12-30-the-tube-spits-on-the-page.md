# Specification: The Tube Spits on the Page

- **Specification ID**: 026
- **Date**: 2026-12-30
- **Slug**: the-tube-spits-on-the-page
- **Status**: Implemented
- **Related Specification**: [025](025-2026-12-30-new-sea-on-the-page.md)
- **Art Direction**: [The tube spits on the page](../docs/ART_DIRECTION.md#the-tube-spits-on-the-page)

---

## Context & Background

In the next version of the game a tube can spit: it blows a cloud of mist out of its mouth.

---

## Problem Statement

The films and pictures of the page show tubes that never do it.

---

## Solution

The films and pictures with a tube are recorded again in the game that spits, as like the present ones as they can be: same place, same surfer, same light, same length, same size.

---

## Implementation Decisions

1. **(user)** The great film of Nazaré keeps its rhythm: the same cuts and the same 30.3 seconds.
2. **(user)** The other films and pictures with a tube stay identical but for the spit.
3. The spit is never forced or painted in. A wave is chosen on which it comes by itself.
4. At Nazaré that asks for a bigger wave: 7.6 metres in place of 4.7. The air and the floaters are gone, there are more hits on the lip, and the mark is 7.0 in place of 7.4. The barrel at Pipeline is another wave as well.
5. The words of the film of Nazaré say what the new one shows, in both languages. The crowd and the lighthouse, which the film does not show, leave them.
6. Files keep their names.
7. **(user)** It goes on the air together with the version of the game that has the spit, never before: the page says only what is true of the published game.

---

## Testing Decisions

In the browser, on a wide window and on a simulated phone, in both languages, with pictures as evidence.

---

## Acceptance Criteria

- [x] 1. The films of Nazaré, of the eight surfers, of the pigdog and of the barrel, and the pictures of Pipeline and Nazaré, show a spit.
- [x] 2. Each film is as long as the one it replaces, and no picture has changed its size.
- [x] 3. Every move and number in the words is the one of its film, in both languages.
- [x] 4. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.
- [x] 5. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- The picture of the beaten challenge, the barrel on the strip of film and the film to share: no spit falls into their moment.
- The past launches of the roadmap, which are history.
