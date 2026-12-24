# BarDawg Trivia

A host-side bar trivia app: open one page on a laptop, run a full trivia night —
real questions, a visible timer, team scoring — without a spreadsheet or a phone app.

**Live:** https://trivia.albinautomation.com

## How to run it

Open `index.html` directly in a browser. That's it — no install, no build step, no
server. Click **Classic Mode** to start a round.

## Current state

- **Classic Mode** is playable end to end: questions are fetched live from the
  [Open Trivia DB](https://opentdb.com/) API, each question has a real 15-second
  countdown, and answering (or timing out) locks the buttons, reveals the correct
  answer, and advances to the next question. A round is 10 questions, then a summary
  screen shows the score.
- **Offline pack.** If Open Trivia DB can't be reached (or hangs for more than 8
  seconds), the error screen offers **Play the offline pack instead**: 58 built-in
  questions, no internet needed, no repeats until the pack is used up. Once chosen it
  stays on for the rest of the night; a "Try online questions" link switches back.
  The pack lives in `Assets/js/offline-pack.js` — add questions there; `npm test`
  checks every entry has exactly 3 distinct wrong answers and no duplicates.
- **Team scoring** works via the "Score" button on the Classic Mode screen: add or
  remove teams at any point, award or adjust points, and see a running scoreboard.
  Scores are saved to the browser's `localStorage`, so a page reload or a closed lid
  doesn't lose the night. "New Game" clears scores after asking for confirmation.
- Scores live in one browser on the host's laptop — there is no backend, no accounts,
  and no cross-device sync. That's the whole design, not a gap.
- **Lightning Round** and **Team Battle** modes referenced in earlier versions of this
  README do not exist and are not currently planned.

## How to deploy it

This is a static site — any static host works:

- **Cloudflare Workers static assets** (live): `npx wrangler deploy` ships the repo root
  (minus `.assetsignore`) to `trivia.albinautomation.com`. The older Pages copy at
  `bardawg-trivia.pages.dev` is a fallback and isn't updated.
- **Self-hosted** on tc1's Caddy: drop the repo contents at
  `http://100.82.11.93:8443/b/bardawg-trivia/` (see `docs/homelab-integration.md` in
  [agent-builds](https://github.com/Jalbin11/agent-builds)).

## Tests

`npm test` (Node 18+, no dependencies) validates the offline question pack. The app
itself still needs no install — `package.json` exists only so CI can run the tests.

## Attribution

Trivia questions are provided by the [Open Trivia DB](https://opentdb.com/), licensed
under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Offline-pack questions were written for this repo and are released under
[CC0](https://creativecommons.org/publicdomain/zero/1.0/).
