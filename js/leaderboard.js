// leaderboard.js
// -----------------------------------------------------------------------------
// Local-only leaderboard, backed by localStorage.
//
// NOTE ON PERSISTENCE: there is no server/backend involved. Each game's
// scores live entirely in the browser's localStorage under a dedicated key
// (see GAME_CONFIGS in game-common.js for the exact keys used). This means:
//   - Scores are private to this device + this browser.
//   - Scores persist across sessions/tabs/reloads until the player clears
//     their browser data (or uses the in-app "Clear leaderboard" option).
//   - Scores do NOT sync across devices and are not visible to anyone else.
// -----------------------------------------------------------------------------

const LEADERBOARD_MAX_ENTRIES = 10;

/**
 * Read the leaderboard array for a given localStorage key.
 * Defensive against corrupted/missing data: always returns an array.
 */
function loadLeaderboard(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn(`Could not read leaderboard "${storageKey}":`, err);
    return [];
  }
}

/**
 * Add a completed session's result to the leaderboard, keep it sorted
 * descending by score, and trim to the top N entries.
 *
 * @param {string} storageKey - localStorage key for this specific game.
 * @param {string} playerName
 * @param {number} finalScore
 * @returns {object[]} the updated (sorted, trimmed) leaderboard.
 */
function addLeaderboardEntry(storageKey, playerName, finalScore) {
  const entries = loadLeaderboard(storageKey);
  entries.push({
    name: playerName || "Anonymous",
    score: finalScore,
    timestamp: Date.now(),
  });
  entries.sort((a, b) => b.score - a.score);
  const trimmed = entries.slice(0, LEADERBOARD_MAX_ENTRIES);
  try {
    localStorage.setItem(storageKey, JSON.stringify(trimmed));
  } catch (err) {
    console.warn(`Could not save leaderboard "${storageKey}":`, err);
  }
  return trimmed;
}

/** Wipe the leaderboard for one game. */
function clearLeaderboard(storageKey) {
  try {
    localStorage.removeItem(storageKey);
  } catch (err) {
    console.warn(`Could not clear leaderboard "${storageKey}":`, err);
  }
}

window.loadLeaderboard = loadLeaderboard;
window.addLeaderboardEntry = addLeaderboardEntry;
window.clearLeaderboard = clearLeaderboard;
