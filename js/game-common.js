// game-common.js
// -----------------------------------------------------------------------------
// Shared game engine used by all three games (Flag to Country, Country to
// Flag, Flag to Capital). Each game page just instantiates `new FlagGame(key)`
// with a key into GAME_CONFIGS below; everything else (round flow, timer,
// scoring, distractor selection, leaderboard, share button) is identical.
// -----------------------------------------------------------------------------

const ROUNDS_PER_SESSION = 10;
const OPTIONS_PER_ROUND = 6;
const ROUND_TIMER_SECONDS = 10;
// Before each round's options appear, the prompt (flag or country name) is
// shown alone for this long, giving the player a moment to think of the
// answer. The 10s answer timer only starts once the options are revealed.
const PREVIEW_SECONDS = 1;

/** Build a Wikimedia/flagcdn SVG URL for a given ISO 3166-1 alpha-2 code. */
function flagUrl(code) {
  return `https://flagcdn.com/${code}.svg`;
}

/**
 * Per-game configuration: what the prompt looks like, what the six options
 * look like, and which localStorage key holds that game's leaderboard.
 * `optionValue` is what's actually compared for correctness - always the
 * country identity (its code), regardless of what's displayed.
 */
const GAME_CONFIGS = {
  "flag-to-country": {
    title: "Flag to Country",
    storageKey: "leaderboard_flag_to_country",
    renderPrompt(country) {
      return `<img class="flag-display" src="${flagUrl(country.code)}" alt="Flag to identify">`;
    },
    renderOption(country) {
      return `<span class="option-label">${country.name}</span>`;
    },
    optionExtraClass: "option-text",
  },
  "country-to-flag": {
    title: "Country to Flag",
    storageKey: "leaderboard_country_to_flag",
    renderPrompt(country) {
      return `<div class="country-name-display">${country.name}</div>`;
    },
    renderOption(country) {
      return `<img class="flag-option-img" src="${flagUrl(country.code)}" alt="${country.name} flag">`;
    },
    optionExtraClass: "option-flag",
  },
  "flag-to-capital": {
    title: "Flag to Capital",
    storageKey: "leaderboard_flag_to_capital",
    renderPrompt(country) {
      return `<img class="flag-display" src="${flagUrl(country.code)}" alt="Flag to identify">`;
    },
    renderOption(country) {
      return `<span class="option-label">${country.capital}</span>`;
    },
    optionExtraClass: "option-text",
  },
};

function getPlayerName() {
  return sessionStorage.getItem("playerName") || "";
}

function setPlayerName(name) {
  sessionStorage.setItem("playerName", name);
}

class FlagGame {
  /**
   * @param {string} gameKey - one of the keys in GAME_CONFIGS.
   * @param {object} dom - references to the DOM elements this engine drives.
   */
  constructor(gameKey, dom) {
    this.config = GAME_CONFIGS[gameKey];
    this.dom = dom;
    this.allCountries = [];
    this.roundCountries = [];
    this.roundIndex = 0;
    this.totalScore = 0;
    this.roundResults = [];
    this.timerHandle = null;
    this.previewHandle = null;
    this.roundStartTime = null;
    this.answered = false;
  }

  async start() {
    this.dom.gameTitle.textContent = this.config.title;
    try {
      this.allCountries = await this.loadCountries();
    } catch (err) {
      console.error(err);
      this.dom.promptArea.innerHTML = `<p style="color:#dc2626;text-align:center;">
        Couldn't load the game data. Try refreshing the page.<br>
        <small>${err.message}</small>
      </p>`;
      return;
    }
    this.roundCountries = shuffleArray(this.allCountries).slice(0, ROUNDS_PER_SESSION);
    this.roundIndex = 0;
    this.totalScore = 0;
    this.roundResults = [];
    // In case "Play Again" is hit while a preview/timer from a previous
    // session is still pending.
    clearTimeout(this.previewHandle);
    clearInterval(this.timerHandle);
    // Warm the browser cache with this session's 10 prompt flags so rounds
    // don't start with a blank image while the SVG downloads.
    this.roundCountries.forEach((c) => {
      const img = new Image();
      img.src = flagUrl(c.code);
    });
    this.dom.resultsScreen.classList.add("hidden");
    this.dom.gameMain.classList.remove("hidden");
    this.playRound();
  }

  async loadCountries() {
    // Data comes from a <script src="data/countries.js"> tag (loaded before
    // this file), not fetch() - see data/countries.js for why. Still async
    // for API consistency / in case this is ever swapped back to fetch().
    if (!window.COUNTRIES_DATA || !window.COUNTRIES_DATA.length) {
      throw new Error("Country data not loaded - is data/countries.js included before game-common.js?");
    }
    return window.COUNTRIES_DATA;
  }

  playRound() {
    this.answered = false;
    const correctCountry = this.roundCountries[this.roundIndex];
    const distractors = pickDistractors(correctCountry, this.allCountries, OPTIONS_PER_ROUND - 1);
    const options = shuffleArray([correctCountry, ...distractors]);

    this.dom.roundCounter.textContent = `${this.roundIndex + 1} / ${ROUNDS_PER_SESSION}`;
    this.dom.scoreDisplay.textContent = `${this.totalScore}`;
    this.dom.promptArea.innerHTML = this.config.renderPrompt(correctCountry);
    this.dom.promptArea.classList.remove("round-enter");
    void this.dom.promptArea.offsetWidth; // restart the enter animation
    this.dom.promptArea.classList.add("round-enter");
    this.dom.feedbackArea.textContent = "";
    this.dom.feedbackArea.className = "feedback-area";

    // --- Preview phase -----------------------------------------------------
    // Show the prompt alone for PREVIEW_SECONDS so the player can start
    // thinking, then reveal the 6 options and only then start the 10s timer.
    this.dom.optionsArea.innerHTML = `<div class="get-ready">Get ready…</div>`;
    this.updateTimerDisplay(ROUND_TIMER_SECONDS);
    this.dom.timerDisplay.classList.add("timer-waiting");

    // Use the preview second to preload the option images (matters for the
    // Country-to-Flag game, where all 6 options are flag images) so they're
    // already cached when the buttons appear and the timer starts.
    options.forEach((c) => {
      const img = new Image();
      img.src = flagUrl(c.code);
    });

    clearTimeout(this.previewHandle);
    this.previewHandle = setTimeout(() => {
      this.dom.timerDisplay.classList.remove("timer-waiting");
      this.dom.optionsArea.innerHTML = "";
      options.forEach((country, i) => {
        const btn = document.createElement("button");
        btn.className = `option-btn ${this.config.optionExtraClass}`;
        btn.style.animationDelay = `${i * 40}ms`;
        btn.dataset.code = country.code;
        btn.innerHTML = this.config.renderOption(country);
        btn.addEventListener("click", () => this.handleAnswer(country, correctCountry));
        this.dom.optionsArea.appendChild(btn);
      });
      this.startTimer(correctCountry);
    }, PREVIEW_SECONDS * 1000);
  }

  startTimer(correctCountry) {
    this.roundStartTime = performance.now();
    this.updateTimerDisplay(ROUND_TIMER_SECONDS);
    clearInterval(this.timerHandle);
    this.timerHandle = setInterval(() => {
      const elapsed = (performance.now() - this.roundStartTime) / 1000;
      const remaining = ROUND_TIMER_SECONDS - elapsed;
      if (remaining <= 0) {
        this.updateTimerDisplay(0);
        this.handleTimeout(correctCountry);
      } else {
        this.updateTimerDisplay(remaining);
      }
    }, 100);
  }

  updateTimerDisplay(secondsRemaining) {
    this.dom.timerDisplay.textContent = `${secondsRemaining.toFixed(1)}s`;
    this.dom.timerDisplay.classList.toggle("timer-low", secondsRemaining <= 3);
    // Shrinking progress bar mirrors the numeric countdown.
    if (this.dom.timerBarFill) {
      const pct = (secondsRemaining / ROUND_TIMER_SECONDS) * 100;
      this.dom.timerBarFill.style.width = `${pct}%`;
      this.dom.timerBarFill.classList.toggle("bar-low", secondsRemaining <= 3);
      this.dom.timerBarFill.classList.toggle("bar-mid", secondsRemaining > 3 && secondsRemaining <= 6);
    }
  }

  handleTimeout(correctCountry) {
    if (this.answered) return;
    this.answered = true;
    clearInterval(this.timerHandle);
    this.lockOptions(correctCountry, null);
    this.recordRound(correctCountry, false, null, 0);
    this.dom.feedbackArea.textContent = `Time's up! The answer was ${correctCountry.name}.`;
    this.dom.feedbackArea.className = "feedback-area feedback-wrong";
    this.advanceAfterDelay();
  }

  handleAnswer(selectedCountry, correctCountry) {
    if (this.answered) return;
    this.answered = true;
    clearInterval(this.timerHandle);

    const elapsedSeconds = (performance.now() - this.roundStartTime) / 1000;
    const isCorrect = selectedCountry.code === correctCountry.code;
    const points = computeRoundScore(isCorrect, elapsedSeconds);

    this.lockOptions(correctCountry, selectedCountry);
    this.recordRound(correctCountry, isCorrect, elapsedSeconds, points);

    if (isCorrect) {
      this.dom.feedbackArea.textContent = `Correct! +${points} points`;
      this.dom.feedbackArea.className = "feedback-area feedback-correct";
    } else {
      this.dom.feedbackArea.textContent = `Not quite. The answer was ${correctCountry.name}.`;
      this.dom.feedbackArea.className = "feedback-area feedback-wrong";
    }

    this.advanceAfterDelay();
  }

  lockOptions(correctCountry, selectedCountry) {
    const buttons = this.dom.optionsArea.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.code === correctCountry.code) {
        btn.classList.add("option-correct");
      } else if (selectedCountry && btn.dataset.code === selectedCountry.code) {
        btn.classList.add("option-wrong");
      }
    });
  }

  recordRound(correctCountry, isCorrect, elapsedSeconds, points) {
    this.totalScore += points;
    this.roundResults.push({
      round: this.roundIndex + 1,
      country: correctCountry.name,
      isCorrect,
      elapsedSeconds,
      points,
    });
    this.dom.scoreDisplay.textContent = `${this.totalScore}`;
  }

  advanceAfterDelay() {
    setTimeout(() => {
      this.roundIndex += 1;
      if (this.roundIndex >= ROUNDS_PER_SESSION) {
        this.showResults();
      } else {
        this.playRound();
      }
    }, 1400);
  }

  showResults() {
    this.dom.gameMain.classList.add("hidden");
    this.dom.resultsScreen.classList.remove("hidden");
    this.dom.finalScore.textContent = this.totalScore;

    const playerName = getPlayerName();
    const leaderboard = addLeaderboardEntry(this.config.storageKey, playerName, this.totalScore);

    this.renderBreakdown();
    this.renderLeaderboard(leaderboard);

    setupShareButton(
      this.dom.shareBtn,
      this.config.title,
      this.totalScore,
      this.dom.shareConfirmation
    );

    this.dom.clearLeaderboardBtn.onclick = () => {
      if (confirm("Clear the local leaderboard for this game? This can't be undone.")) {
        clearLeaderboard(this.config.storageKey);
        this.renderLeaderboard(loadLeaderboard(this.config.storageKey));
      }
    };

    this.dom.playAgainBtn.onclick = () => this.start();
  }

  renderBreakdown() {
    this.dom.breakdownBody.innerHTML = this.roundResults
      .map((r) => {
        const timeLabel = r.elapsedSeconds === null ? "no answer" : `${r.elapsedSeconds.toFixed(1)}s`;
        const resultLabel = r.isCorrect ? "Correct" : "Incorrect";
        const resultClass = r.isCorrect ? "result-correct" : "result-incorrect";
        return `<tr>
          <td>${r.round}</td>
          <td>${r.country}</td>
          <td class="${resultClass}">${resultLabel}</td>
          <td>${timeLabel}</td>
          <td>${r.points}</td>
        </tr>`;
      })
      .join("");
  }

  renderLeaderboard(entries) {
    if (entries.length === 0) {
      this.dom.leaderboardBody.innerHTML = `<tr><td colspan="4">No scores yet. Be the first!</td></tr>`;
      return;
    }
    this.dom.leaderboardBody.innerHTML = entries
      .map((e, i) => {
        const date = new Date(e.timestamp);
        const dateLabel = date.toLocaleDateString();
        return `<tr>
          <td>${i + 1}</td>
          <td>${escapeHtml(e.name)}</td>
          <td>${e.score}</td>
          <td>${dateLabel}</td>
        </tr>`;
      })
      .join("");
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

window.GAME_CONFIGS = GAME_CONFIGS;
window.FlagGame = FlagGame;
window.getPlayerName = getPlayerName;
window.setPlayerName = setPlayerName;
window.flagUrl = flagUrl;
