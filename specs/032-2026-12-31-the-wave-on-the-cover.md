# Specification: The Wave on the Cover

- **Specification ID**: 032
- **Date**: 2026-12-31
- **Slug**: the-wave-on-the-cover
- **Status**: Not Implemented
- **Related Specification**: [003 — Nazaré Opens the Page](003-2026-12-27-nazare-opens-the-page.md), whose film moves up to the cover, and [025 — New Sea on the Page](025-2026-12-30-new-sea-on-the-page.md), whose card stays on it.
- **Art Direction**: none yet. The decision is added when the user has approved the look.

---

## Context & Background

The short link, `marola.online`, opens this page. Its cover is a copy of the opening screen of the game: the same bay, the same couple with the board, the same logo, and a menu in the same place with a yellow *Play* on top.

---

## Problem Statement

### 1. Play seems to do nothing

Who presses *Play* expects the game. What opens is a screen that looks almost the same, with another *Play* in the same place.

### 2. The menu is not a menu

*Learn to surf*, *Surfer* and *Moves* stand in the menu of the game too. There they open something. Here they only scroll down to a text.

### 3. The first screen does not show the game

It shows a drawing that stands still. Who presses *Play* or leaves at once has not seen one wave.

---

## Solution

1. The film of Nazaré fills the cover, in the place of the couple and the bay.
2. The menu leaves. One button stays: "I want to play" / "Quero jogar".
3. Everything else on the cover stays: the logo with the version, the card of the last launch and the buttons in the corner.

---

## Practical Gains

1. **The first screen**:
   - *Before*: a drawing, the same as in the game.
   - *Now*: a giant wave, ridden in the game.
2. **The press on the button**:
   - *Before*: the picture hardly changes, and it seems that nothing happened.
   - *Now*: the film gives way to the opening screen of the game. One sees that one has arrived somewhere else.

---

## User Stories

- [ ] 1. As a visitor, I want to see the game move as soon as the page opens, so that I know what I am going to play.
- [ ] 2. As a visitor, I want one clear button, so that I do not take the page for the game.
- [ ] 3. As a visitor who is not sure yet, I want to scroll through the rest of the page, so that I see more before I play.

---

## Implementation Decisions

1. **(user)** The picture of the couple leaves the cover, and the film of Nazaré takes its place.
2. **(user)** The menu leaves, with all its items. Only the button to the game stays.
3. **(user)** The button says "Quero jogar". In English **(small choice)** "I want to play".
4. **(user)** Everything else stays: logo, version, card and corner.
5. **(proposal)** The film is recorded again: the same wave, without the shouts and without the mark at its end. In the film of today "OFF THE LIP!" lies where the logo stands, and the last seconds show a second logo of Marola.
6. **(proposal)** The film fills the whole cover, behind everything, and the drawing of the bay leaves the cover with the couple. The bay stays behind the rest of the page.
7. **(proposal)** The film leaves the part *Nazaré*, right below, so that the same wave is not shown twice in a row. Its title, its text, *Drop in* and the field for the email stay.
8. **(proposal)** On a phone the large button with the icon stays as it is and only changes its word: "Quero jogar", with "em tela cheia" below it.
9. **(proposal)** Below 1200 px the way to the surf report was an item of the menu, and a phone held upright did not show the card. Without the menu there is room: the card shows there too, and is the way to the report.
10. The film begins by itself, without sound, and starts again at its end. Its still picture is there first, so that the cover is never empty. A phone held upright gets the square cut. Who asked the system for less motion sees the still picture.
11. The other buttons to the game, further down, keep their words and their addresses. The parts of the page keep their anchors, so that an old link to one of them still works.
12. `docs/ART_DIRECTION.md` says today that the page looks like the opening screen of the game, and that the menu of the cover follows the order of the page. Both are corrected with the decision. Colours, letters, plates and frames stay those of the game.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence: the cover at widths of 390, 800, 1440 and 3440 and on a phone on its side, in both languages, at the start, in the middle and at the end of the film. At 1440 also with less motion switched on.

---

## Acceptance Criteria

- [ ] 1. The cover shows the film of Nazaré over its whole area. Neither the couple nor the drawing of the bay is on it.
- [ ] 2. The cover has no menu. The only button to the game says "Quero jogar", in English "I want to play", and opens the game.
- [ ] 3. The logo with the version, the card of the last launch and the buttons in the corner are still there and lead where they led before.
- [ ] 4. No shout, no mark and no second logo appears in the film of the cover, from its first to its last second.
- [ ] 5. Logo, button, card and corner do not lie over one another at any of the widths checked, and every word on them can be read over the film.
- [ ] 6. The film begins by itself without sound and starts again at its end. Before it has loaded, and for who asked for less motion, its still picture is there.
- [ ] 7. The part *Nazaré* has no film, and still has its title, its text, *Drop in* and the field for the email.
- [ ] 8. The surf report can be reached from the cover at every width checked.
- [ ] 9. The page works in both languages, on a wide window and on a simulated phone, without an error in the console, and nothing reaches beyond the width of the screen.
- [ ] 10. The user approved the look, and the decision is in `docs/ART_DIRECTION.md`.

---

## Out of Scope

- The opening screen of the game, and whether who comes from this page passes it. That is work in the repository of the game.
- The picture of a shared link, which shows the couple.
- The cover of the surf report.
- The other parts of the page.
