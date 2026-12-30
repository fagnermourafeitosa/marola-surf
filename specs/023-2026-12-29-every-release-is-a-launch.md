# Specification: Every Release Is a Launch

- **Specification ID**: 023
- **Date**: 2026-12-29
- **Slug**: every-release-is-a-launch
- **Status**: Waiting Approve
- **Related Specification**: [022 — Open Roadmap](022-2026-12-28-open-roadmap.md). This one takes the place of its table of the releases (decisions 2 and 12) and of the way a release is written (decision 8, of which the part about mechanics stays). [021 — How Far They Go](021-2026-12-28-how-far-they-go.md) counts.
- **Art Direction**: one decision, written when the user has approved it on the page.

---

## Context & Background

The open roadmap shows the releases in a table: feature, day, status. The words were written anew three times on 2026-12-29, and each time the user said no: first they described the scenery, then they were labels, then they were lively but short, and still a list.

The user:

- "quem le ve bullets": whoever reads it sees bullets.
- "é marketeiro mesmo, nao é listagem de release de projeto de software": it is marketing, not the list of the releases of a software project.
- Of the text for 3.7.0 below: "esse mesmo. totm q eu quero é esse": this is the tone he wants.

---

## Problem Statement

### 1. The page reads like a changelog

A name, a day and a status in each row. Nobody wants to surf because of a table.

### 2. Nothing sells

There is no picture beside what is new, no text that speaks to the player, and no button that takes him there.

### 3. Everything is equally important

A new beach has the same row as hair that dries sooner.

---

## Solution

1. **A release is a launch.** It has a headline of its own, a large picture from the game, one short paragraph that speaks to the player, and one button.
2. **The newest one is the largest** and stands on top. Those before it follow, smaller.
3. **The button takes him to what the text is about**: at a beach, straight to that beach.
4. **Version and day are small print** under the button.
5. **A release that is no launch** is one line at the end of the page.
6. **The rule of how to write a release** changes in the `README.md`, and in the `AGENTS.md` of the game.

---

## Practical Gains

1. **Whoever comes wants to play**:
   - *Before*: he read a list of features.
   - *Now*: he reads one promise, sees it, and one press takes him there.
2. **A release has weight**:
   - *Before*: each took the same row.
   - *Now*: what is great looks great, and what is small is out of the way.
3. **The author sees what sells**:
   - *Before*: *Play* was counted once for the whole table.
   - *Now*: it is counted for each launch.

---

## User Stories

- [x] 1. As a visitor, I want to feel in a few seconds what is new, so that I want to play it.
- [x] 2. As a visitor, I want to press once and be at the beach that I have just read about.
- [x] 3. As a player who comes back, I want to see at once what came since I was here.
- [x] 4. As the author, I want a new release to go in with a headline, a paragraph, a picture and a button, always in the same form.
- [x] 5. As the author, I want to know which launch makes people play.

---

## The Launches

The texts are part of this specification. Each is true of the published game, does not describe the scenery and reveals no mechanic.

### 3.7.0

| | Portuguese | English |
|---|---|---|
| Headline | **Arpoador: a noite é sua** | **Arpoador: the night is yours** |
| Text | O surfe carioca nasceu aqui, e a próxima onda é sua. Rema, dropa e vai com ela até onde der. Escureceu? Fica. O holofote acende e a noite vira sessão. | Surfing in Rio was born here, and the next wave is yours. Paddle, drop in and ride it as far as it goes. Getting dark? Stay. The floodlight comes on, and the night turns into a session. |
| Button | Surfar no Arpoador | Surf Arpoador |
| Opens | the beach | |
| Picture | new: a wave of the Arpoador at night, with the floodlight on | |

### 3.5.0

| | Portuguese | English |
|---|---|---|
| Headline | **Chega mais perto** | **Come closer** |
| Text | Chega de ver o surfe de longe. Agora a parede cresce na sua frente, e dá para sentir cada metro dela. Em Nazaré, respira fundo antes. | No more watching from far away. Now the wall grows right in front of you, and you feel every metre of it. At Nazaré, take a deep breath first. |
| Button | Sentir de perto | Feel it up close |
| Opens | the game | |
| Picture | new: the surfer up close on a great wave | |

### 3.1.0

| | Portuguese | English |
|---|---|---|
| Headline | **Itaúna: levanta a galera** | **Itaúna: bring the crowd to its feet** |
| Text | O Maracanã do surfe entrou no jogo. A onda é forte e pede manobra grande. Entra, acelera e faz a sua. | The Maracanã of surfing is in the game. The wave is strong and asks for a big move. Paddle out, pick up speed and make yours. |
| Button | Surfar em Itaúna | Surf Itaúna |
| Opens | the beach | |
| Picture | new: a big move at Itaúna | |

### 3.0.0

| | Portuguese | English |
|---|---|---|
| Headline | **Sinta a onda** | **Feel the wave** |
| Text | A onda está na ponta dos seus dedos. Rema, fica em pé e sente a prancha responder. Nunca surfou? Aprende agora, do seu jeito, e cai na água. | The wave is in your fingers. Paddle, stand up and feel the board answer. Never surfed? Learn now, your own way, and get into the water. |
| Button | Cair na água | Get into the water |
| Opens | the game | |
| Picture | new: he drops into a wave | |

### 2.13.0

| | Portuguese | English |
|---|---|---|
| Headline | **Ela chegou** | **She is here** |
| Text | O rosto, o cabelo e a roupa são dela. O mar é o mesmo, e não alivia para ninguém. Monta a sua surfista e mostra de quem é o pico. | The face, the hair and the clothes are hers. The sea is the same, and it goes easy on nobody. Make your surfer and show them whose break this is. |
| Button | Surfar com ela | Surf with her |
| Opens | the game | |
| Picture | new: the woman on a wave | |

### 2.5.0

| | Portuguese | English |
|---|---|---|
| Headline | **Tem tubarão** | **There is a shark** |
| Text | Você não está sozinho na água. Boa sorte. | You are not alone in the water. Good luck. |
| Button | Entrar mesmo assim | Go in anyway |
| Opens | Cacimba do Padre | |
| Picture | new: only the fin, far away | |

### 2.0.0

| | Portuguese | English |
|---|---|---|
| Headline | **Agora tem que ler o mar** | **Now you have to read the sea** |
| Text | Olha o horizonte, escolhe a sua onda e rema. São três níveis, e nenhum é moleza. O mar não vai facilitar. Nem a gente. | Look at the horizon, pick your wave and paddle. There are three levels, and none is easy. The sea will not help you. Neither will we. |
| Button | Encarar o mar | Face the sea |
| Opens | the game | |
| Picture | new: he sits on his board and waves come up far out | |

### 1.12.0

| | Portuguese | English |
|---|---|---|
| Headline | **Clipa isso!** | **Clip that!** |
| Text | Aquela onda merece plateia. Um toque e ela vira vídeo, pronto para mandar para quem duvidou. | That wave deserves an audience. One press makes it a video, ready to send to whoever doubted you. |
| Button | Fazer a minha onda | Make my wave |
| Opens | the game | |
| Picture | a moment of the film of the pigdog that the page has | |

### 1.1.0

| | Portuguese | English |
|---|---|---|
| Headline | **Nazaré: rema quem tem coragem** | **Nazaré: paddle if you dare** |
| Text | As maiores ondas já surfadas no mundo foram aqui. O mar vira montanha, e a próxima vem na sua direção. | The biggest waves ever surfed were surfed here. The sea turns into a mountain, and the next one is coming your way. |
| Button | Encarar Nazaré | Face Nazaré |
| Opens | the beach | |
| Picture | new: a giant of Nazaré. The one of the film carries the signs of the game (decision 9) | |

### 1.0.0

| | Portuguese | English |
|---|---|---|
| Headline | **O primeiro Marola** | **The first Marola** |
| Text | Três praias, onda de todo tamanho e um surfista com a sua cara. Começou aqui, e a próxima onda ainda é sua. | Three beaches, waves of every size and a surfer who looks like you. It began here, and the next wave is still yours. |
| Button | Jogar | Play |
| Opens | the game | |
| Picture | the card of Pipeline that the page has | |

### The others

One line each under *E ainda* / *And also*, small, only title, version and day: 2.12.0, 2.11.0, 2.10.0, 2.9.0, 2.8.0, 2.6.0, 2.4.0, 2.3.0, 2.2.0, 2.1.0, 1.15.0, 1.14.0, 1.13.0, 1.11.0, 1.10.0, 1.9.0, 1.8.0, 1.7.0, 1.6.0, 1.5.0, 1.4.0 and 1.2.0. The titles are those of today.

---

## Implementation Decisions

### The page

1. **(user)** No table. Each release is a launch: picture, headline, one paragraph, one button.
2. **(user)** The newest one is larger and stands on top.
3. **(user)** The button goes straight to the beach or to what was announced. The game can be opened at a beach by its address. Where what is new has no address of its own, the button opens the game.
4. **(user)** Version and day are small, under the button. The status "No jogo" goes away.
5. **(user)** A release without the strength of a launch is one line at the end.
6. **(proposal)** Which are launches: the ten above. The author can move one up or down by saying so.
7. **(proposal)** The picture of the newest launch fills the width of the frame, with the words on its dark side. The others have the picture on one side and the words on the other. On a phone the picture is square and stands above the words, as in the rest of the page.
8. **(proposal)** Pictures, not films: ten films would make the page heavy on a phone. The pictures below load only when they come near.
9. **(proposal)** Every picture comes from the running game, without its signs, at the best hour for that beach. The user sees each one before it is published.
10. **(small choice)** The heading of the part is *Já está na água* / *Already in the water*, in place of *Releases*. On the picture of the newest one hangs the yellow label *Acabou de chegar* / *Just in*.

### The proposals

11. **(proposal)** Their part, the form for an idea and its place stay. The empty table goes away: while there is no proposal, only the form stands there. The first proposal gets the same form as a launch, with the label *Vem aí* / *Coming*, and without a button.

### How a release is written

12. **(user)** The tone is that of 3.7.0. The rule takes the place of the one in the `README.md`:
    - It is an advertisement and not a list. It sells what the player is going to live, and speaks to him.
    - A headline of up to six words, with a promise or a dare.
    - One paragraph of two to four short sentences, with verbs that tell him what to do: paddle, drop in, stay.
    - Of all that is new it picks the one or two strongest things. The rest is not named.
    - It never describes the scenery, never reveals a mechanic, and says only what is true.
    - One button, with words of its own.
13. **(proposal)** The release on GitHub carries the headline and the paragraph in English, and the address of the game. The ten that are there get theirs. The others stay as they are.
14. **(proposal)** The steps 4 and 5 of *Release* in the `AGENTS.md` of the game follow: with a *major* or a *minor* the launch is written first and shown to the user together with the question for the tag, with its picture. Without strength for a launch it is one line.

### The code

15. **(proposal)** The entries stay data, in `page/roadmap-entries.mjs`. A launch has `version`, `day`, `headline`, `text`, `button`, `opens` and `picture`; one of the others has `version`, `day` and `title`.
16. **(proposal)** Each launch is a part of the page with a name of its own, so that Analytics counts for each one who saw it and who pressed. No new event.
17. The version on the cover of the page of the game goes on being the newest one, also when that one is only a line.

---

## Market Practice

- [No Man's Sky, Voyagers](https://www.nomanssky.com/voyagers-update/): each update has a name, a large picture, an opening that speaks to the player and says what he can do, and a button to buy near the top and at the end. The technical list comes last.
- [How To Market A Game](https://howtomarketagame.com/2020/07/06/how-to-make-your-games-features-more-interesting/), [Imperative Verbs](https://gamedeveloper.com/business/how-to-write-compelling-feature-lists-imperative-verbs) and [Making People Understand and Care](https://www.gamedeveloper.com/business/making-people-understand-and-care-about-your-game): sell what the player does and feels, begin with a verb, pick only a few things. This is the opinion of people of the trade. None of them brings numbers.
- The pages of Sea of Thieves and Minecraft could not be read.

---

## Testing Decisions

There are no unit tests. Every check is made in the browser, with pictures as evidence.

- Every button, in both languages, opens the published game, and one of a beach opens that beach.
- The page before and after, in a wide window and on a simulated phone.
- The page with the pictures: how much a phone loads before one scrolls.
- The page of the game looks as before, with the same version on its cover.

---

## Acceptance Criteria

- [x] 1. No table is left on the page.
- [x] 2. The ten launches stand there with the texts above, in both languages, the newest one largest and on top.
- [x] 3. The button of a beach opens the game at that beach.
- [x] 4. The other releases are one line each at the end.
- [x] 5. The form for an idea works as before.
- [ ] 6. The rule stands in the `README.md`, and the `AGENTS.md` of the game follows it. *Missing: The `README.md` is done. The `AGENTS.md` of the game is written and goes in with the publication.*
- [ ] 7. The releases on GitHub of the ten launches carry headline and paragraph. *Missing: With the publication.*
- [x] 8. Analytics tells the launches apart, seen and pressed.
- [ ] 9. The user approved the look and each picture, and the decision is in `docs/ART_DIRECTION.md`. *Missing: The user is looking at them.*
- [x] 10. The page works in both languages, on a wide window and on a simulated phone, without an error in the console.

---

## Out of Scope

- A page of its own for each launch.
- A film for each launch.
- The cover of the roadmap, the page of the game and its cards of the beaches.
- The *patch* releases.
- A new address in the game, for example one that opens the lessons or the maker.

---

## Further Notes

- An address that opens the maker or the lessons would let the buttons of 2.13.0 and 3.0.0 go straight there. It would be work in the game, in a specification of its own.
