# Flag Guesser Suite

A small suite of three browser-based flag/geography quiz games:

1. **Flag to Country** (`game1.html`) - see a flag, pick the country name.
2. **Country to Flag** (`game2.html`) - see a country name, pick the correct flag.
3. **Flag to Capital** (`game3.html`) - see a flag, pick the correct capital city.

All three share the same visual theme, the same country dataset, and the same
scoring rules, but keep **separate local leaderboards**.

Plain HTML/CSS/JavaScript, no build step, no dependencies - ready to serve as
a static site (e.g. GitHub Pages).

## File structure

```
index.html              Main menu: enter your name, pick a game, view leaderboards
game1.html               Flag to Country
game2.html               Country to Flag
game3.html               Flag to Capital
css/
  style.css              Shared visual theme for the whole suite
data/
  countries.js            Country/flag/capital/region dataset (edit this to add/fix data)
js/
  scoring.js              Round-scoring formula
  distractors.js           Region/subregion-aware multiple-choice distractor picker
  leaderboard.js           localStorage-backed leaderboard read/write/clear
  share.js                 Web Share API + clipboard-copy fallback for "Share Results"
  game-common.js           Shared game engine (round flow, timer, rendering) used by all 3 games
```

## Running locally

Just open `index.html` in a browser - no server required. The dataset in
`data/countries.js` is loaded via a plain `<script>` tag rather than
`fetch()`, specifically so the game works even when opened directly from
disk (`file://...`); `fetch()`-ing a local JSON file is blocked by browser
security policy in that case, which is not obvious from the symptoms (the
menu works fine, but game screens load with no options).

You can still serve it over HTTP if you prefer (`python3 -m http.server`,
`npx serve .`, VS Code "Live Server", etc.) - it works identically either
way, since there's no build step.

## Deploying to GitHub Pages

1. Push this folder's contents to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to "Deploy from a branch",
   pick the branch (e.g. `main`) and the root folder (`/`).
4. Save. GitHub will publish the site at
   `https://<your-username>.github.io/<repo-name>/`.

No build step, secrets, or environment variables are required for the game to
run - everything needed to play (country data, flag images) is either
bundled in `data/countries.js` or loaded from the public
[flagcdn.com](https://flagcdn.com) CDN.

### About "backend service keys"

This app has **no backend**. There is nothing to configure or keep secret:

- Flags are loaded at runtime from flagcdn.com by ISO country code
  (`https://flagcdn.com/{code}.svg`) - a free, public, no-auth-required CDN.
  No API key needed.
- Leaderboards are 100% client-side, stored in the browser's `localStorage`
  (see below) - there is no database, server, or API key involved.

If you later want a **shared, cross-device leaderboard**, that would require
adding a real backend (e.g. a small serverless function + database, or a
service like Firebase/Supabase) and is intentionally out of scope here per
the "local only" requirement - but if you add one, that's where you'd plug in
its API key/config (e.g. a `firebaseConfig` object or a REST endpoint URL),
likely in a new `js/leaderboard-remote.js` alongside the existing local one.

## Data source

`data/countries.js` covers all UN member states plus the UN General
Assembly non-member observer states (Holy See and the State of Palestine),
195 entries total, sourced from the country list on
[Wikipedia's "List of national flags of sovereign states"](https://en.wikipedia.org/wiki/List_of_national_flags_of_sovereign_states).
It's a plain JSON array assigned to `window.COUNTRIES_DATA` (see the comment
at the top of the file for why it's `.js` instead of `.json`). Each entry has:

```json
{
  "name": "France",
  "code": "fr",
  "capital": "Paris",
  "region": "Europe",
  "subregion": "Western Europe"
}
```

- `code` is the ISO 3166-1 alpha-2 code, used to build the flag image URL
  (`https://flagcdn.com/{code}.svg`).
- `region` / `subregion` follow the UN geoscheme and drive the
  same-region/same-subregion multiple-choice distractor logic (see
  `js/distractors.js`).

To fix or extend the data (e.g. add a disputed territory, correct a capital),
just edit the array in `data/countries.js` like you would any JSON -
nothing else needs to change.

## Round flow

Each round starts with a **1-second preview**: the prompt (flag or country
name) is shown alone with a "Get ready…" placeholder so the player can start
thinking. The 6 answer options then appear and the 10-second answer timer
starts - answer speed is measured from the moment the options are revealed,
not from the start of the preview.

## Scoring

Implemented in `js/scoring.js`:

- Answer within **0.5s**: flat **160 points** (110 base + 50 speed bonus).
- Answer within **1.0s**: flat **110 points**.
- Answer between **1.0s and 10.0s**: `max(20, 110 - 10 * (secondsElapsed - 1))`
  - i.e. lose 1 point per additional 0.1s, floor of 20.
- Wrong answer, or no answer before the 10s timer runs out: **0 points**.

## Leaderboards (local only)

Each game keeps its own top-10 leaderboard in `localStorage`, under its own
key:

| Game             | localStorage key              |
|------------------|--------------------------------|
| Flag to Country  | `leaderboard_flag_to_country`  |
| Country to Flag  | `leaderboard_country_to_flag`  |
| Flag to Capital  | `leaderboard_flag_to_capital`  |

**These leaderboards are private to your own device and browser.** There is
no server involved, so nobody else can see or affect them, and they don't
sync across devices. They persist across sessions/reloads until you clear
your browser's site data, or use the "Clear leaderboard" button available on
each game's results screen and on the main menu.

## Sharing results

The results screen's "Share Results" button uses the native
[Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
where supported (most mobile browsers, including iOS Safari), letting the
player share their score via Messages, Mail, or any installed app. On
browsers without `navigator.share` support (most desktop browsers), it falls
back to copying the share text to the clipboard and shows a brief "Result
copied to clipboard!" confirmation. Sharing is optional and never blocks or
breaks the results screen if it fails or is cancelled.
