# Prompt for Fable 5: Flag Guessing Game Suite

Build a browser-based game suite hosted on GitHub Pages (static hosting). It consists of three related games sharing the same visual style and country/flag data, but with separate leaderboards.

## Data Source

Use the flags and country names listed at this Wikipedia page: https://en.wikipedia.org/wiki/List_of_national_flags_of_sovereign_states#Flags_of_UN_member_states_and_General_Assembly_non-member_observer_states

Build a structured dataset (JSON) with one entry per country containing:
- Country name
- Flag image (SVG preferred, sourced from Wikimedia Commons or a reliable open flag CDN such as flagcdn.com)
- Capital city
- Region (use the UN geoscheme: Africa, Americas, Asia, Europe, Oceania)
- Subregion where possible (e.g., Northern Africa, Western Asia, Southern Europe, Caribbean) so difficulty grouping can be more precise than just the five broad regions

Include all UN member states and the UN General Assembly non-member observer states listed on that page.

## Shared Requirements Across All Three Games

1. Player enters their name at the start of each session.
2. Each game is 10 rounds.
3. Each round has a 10 second timer to answer.
4. Each round presents 6 multiple choice answers.
5. The 5 incorrect answers in a round must be drawn from the same region (ideally same subregion first, falling back to region if the subregion doesn't have enough countries) as the correct answer, to make the game harder than random distractors.
6. No repeat countries within a single session's 10 rounds.
7. Randomize which of the 6 buttons holds the correct answer each round.

### Scoring Formula (applies to all three games)

- If the player answers correctly within the first 1.0 second of the round, they get a flat 110 points.
- After 1.0 second, points decrease by 1 point for every additional 0.1 second elapsed, down to a floor of 20 points at the 10 second mark. In other words: `points = max(20, 110 - 10 * (secondsElapsed - 1))` for answers between 1.0s and 10.0s.
- If the player answers correctly within the first 0.5 seconds, add a 50 point bonus on top of the base 110 (so the fastest possible correct answer is worth 160 points).
- Incorrect answers score 0 points for that round, regardless of speed.
- No answer submitted before the timer expires also scores 0 points.
- Show the running total score after each round and the final score on a results screen.

### Leaderboard (local only)

Use `localStorage` to track scores on the player's own device/browser. No external backend or shared live leaderboard is needed.

Requirements:
- Each of the three games stores its scores under its own separate `localStorage` key (three total, clearly named, e.g. `leaderboard_flag_to_country`, `leaderboard_country_to_flag`, `leaderboard_flag_to_capital`).
- Store player name, final score, and timestamp per completed session.
- Display a local top 10 leaderboard for that specific game, visible on the results screen after finishing a session and also accessible from the main menu.
- Leaderboard persists across sessions on the same device/browser until the player clears their browser data. Note this behavior in the README and in a code comment.
- Include a small "Clear leaderboard" option somewhere in the UI (e.g. main menu or leaderboard view) so players can reset their local scores if they want to.

### Share Results Button

After each completed session (on the results screen), include a "Share Results" button that lets the player share their score.

Requirements:
- Use the native Web Share API (`navigator.share`), which works on iOS Safari and lets the player choose to share via Messages (text), Mail, or other apps installed on their device.
- The shared content should be a short text summary, for example: `"I scored 780 points on Flag to Country! Can you beat me?"` including the game name and final score. Include a link back to the game's URL if easily determinable at runtime (e.g. `window.location.href`).
- Since `navigator.share` is not supported in all browsers (notably most desktop browsers), implement a fallback: if `navigator.share` is unavailable, copy the share text to the clipboard and show a brief confirmation message like "Result copied to clipboard!" instead of failing silently or throwing an error.
- Do not block the results screen or leaderboard display if sharing fails or is cancelled by the player; sharing is an optional action layered on top of the results screen, not a required step.

## Game 1: Flag to Country Name

- Displays a country's flag.
- Player picks the correct country name from 6 multiple choice buttons.

## Game 2: Country Name to Flag

- This is the inverse of Game 1.
- Displays a country's name as text.
- Player picks the correct flag from 6 flag image buttons.
- Same scoring rules, same 6-from-same-region distractor logic, same 10 rounds and 10 second timer, separate leaderboard from Game 1.

## Game 3: Flag to Capital City

- Displays a country's flag.
- Player picks the correct capital city name from 6 multiple choice buttons (the 6 capital city options should still be drawn from countries in the same region/subregion as the correct country, to keep difficulty consistent).
- Same scoring rules, same 10 rounds and 10 second timer, separate leaderboard from Games 1 and 2.

## Structure and Navigation

- A main landing page/menu where the player picks which of the three games to play and enters their name once per session.
- Consistent visual theme and layout across all three games so the suite feels cohesive.
- Clear round counter (e.g., "Round 3 of 10"), a visible countdown timer, and a visible running score during gameplay.
- A results screen after the 10th round showing final score, a breakdown per round if easy to include, and the live leaderboard for that game.

## Technical Preferences

- Plain HTML, CSS, and JavaScript (no build step required) so it deploys directly to GitHub Pages without a compilation pipeline.
- Organize the project so the flag/country/capital JSON dataset is a separate data file, not hardcoded inline, so it is easy to review and update.
- Clean, readable, well-commented code, especially around the scoring formula and the region-based distractor selection logic, since those are the trickiest parts to get right.
- Mobile-responsive layout, since this will likely be played on phones as well as desktops.

## Deliverables

- Full file structure ready to push to a GitHub repository and enable via GitHub Pages.
- A short README explaining setup, including where to plug in the backend service keys for the leaderboard.
