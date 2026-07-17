// scoring.js
// -----------------------------------------------------------------------------
// Scoring formula shared by all three games.
//
// Rules (see fable5-flag-game-prompt.md):
//   - Answering within the first 0.5s of the round scores a flat 160 points
//     (110 base + 50 speed bonus).
//   - Answering between 0.5s and 1.0s scores a flat 110 points.
//   - Answering between 1.0s and 10.0s decays linearly: 1 point lost for
//     every additional 0.1s elapsed, down to a floor of 20 points.
//       points = max(20, 110 - 10 * (secondsElapsed - 1))
//   - Any incorrect answer, or no answer submitted before the 10s timer
//     expires, scores 0 points for that round.
// -----------------------------------------------------------------------------

/**
 * Compute the points earned for a single round.
 *
 * @param {boolean} isCorrect - whether the selected answer was correct.
 * @param {number|null} secondsElapsed - time between round start and the
 *   player's answer, in seconds. Pass null (or leave undefined) if the
 *   player never answered before the timer ran out.
 * @returns {number} integer points earned for the round (0 or more).
 */
function computeRoundScore(isCorrect, secondsElapsed) {
  // No answer, or a wrong answer: no points regardless of timing.
  if (!isCorrect || secondsElapsed === null || secondsElapsed === undefined) {
    return 0;
  }

  // Clamp to the valid round window. Anything at/after 10s should have
  // already been treated as "no answer" by the timer, but clamp defensively.
  const t = Math.max(0, Math.min(secondsElapsed, 10));

  let points;
  if (t <= 0.5) {
    // Fastest tier: flat base (110) + speed bonus (50).
    points = 110 + 50;
  } else if (t <= 1.0) {
    // Flat base, no bonus.
    points = 110;
  } else {
    // Linear decay: lose 1 point per 0.1s after the first second, floor 20.
    points = Math.max(20, 110 - 10 * (t - 1));
  }

  return Math.round(points);
}

// Exposed as a plain global (no build step / bundler in this project).
window.computeRoundScore = computeRoundScore;
