// share.js
// -----------------------------------------------------------------------------
// "Share Results" button behavior.
//
// Uses the native Web Share API where available (mobile Safari/Chrome, etc.),
// and falls back to copying the share text to the clipboard on browsers that
// don't support it (most desktop browsers). Sharing is always optional and
// never blocks/breaks the results screen - failures and cancellations are
// swallowed quietly.
// -----------------------------------------------------------------------------

/**
 * Build the share text for a completed session.
 */
function buildShareText(gameTitle, score) {
  return `I scored ${score} points on ${gameTitle}! Can you beat me?`;
}

/**
 * Wire up a share button. Attempts navigator.share first; falls back to
 * clipboard copy (with a brief on-screen confirmation) if unavailable or if
 * the share fails for a reason other than the user cancelling.
 *
 * @param {HTMLElement} buttonEl
 * @param {string} gameTitle
 * @param {number} score
 * @param {HTMLElement} confirmationEl - element used to show brief status text
 */
function setupShareButton(buttonEl, gameTitle, score, confirmationEl) {
  // Assigned via onclick (not addEventListener) because showResults() calls
  // this again on every "Play Again" replay - onclick safely overwrites the
  // previous handler instead of stacking up duplicate listeners.
  buttonEl.onclick = async () => {
    const text = buildShareText(gameTitle, score);
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ text, url, title: gameTitle });
      } catch (err) {
        // AbortError = user cancelled the share sheet; that's fine, do nothing.
        if (err && err.name !== "AbortError") {
          console.warn("Share failed, falling back to clipboard:", err);
          await copyToClipboardFallback(`${text} ${url}`, confirmationEl);
        }
      }
      return;
    }

    // navigator.share not supported on this browser: copy to clipboard instead.
    await copyToClipboardFallback(`${text} ${url}`, confirmationEl);
  };
}

async function copyToClipboardFallback(text, confirmationEl) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      // Very old browser fallback: temporary textarea + execCommand.
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showConfirmation(confirmationEl, "Result copied to clipboard!");
  } catch (err) {
    // Even the fallback failed (e.g. clipboard permission denied). Don't
    // throw - sharing is optional, just let the player know.
    console.warn("Clipboard fallback failed:", err);
    showConfirmation(confirmationEl, "Couldn't share automatically - copy your score manually.");
  }
}

function showConfirmation(confirmationEl, message) {
  if (!confirmationEl) return;
  confirmationEl.textContent = message;
  confirmationEl.classList.add("visible");
  clearTimeout(confirmationEl._hideTimer);
  confirmationEl._hideTimer = setTimeout(() => {
    confirmationEl.classList.remove("visible");
  }, 2500);
}

window.buildShareText = buildShareText;
window.setupShareButton = setupShareButton;
