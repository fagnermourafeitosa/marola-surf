// challenge-to-the-game.js — who opens the link that came with a video is taken on to the game, to that beach and that challenge.
//
// Does:      sends an address with a beach on to the game with all it says, before anything of the page is shown. The way back leaves the page out.
// Does not:  read or check what the link says: the game does. Touch any other address.
// Used by:   shared-parts.mjs, as the first script of the page of the game.
if (new URLSearchParams(location.search).has('beach')) location.replace(`${document.currentScript.dataset.gameAddress}/${location.search}`);
