// distractors.js
// -----------------------------------------------------------------------------
// Region/subregion-aware distractor selection.
//
// Goal: the 5 wrong answers offered alongside the correct one should come
// from the *same neighborhood* of the world as the correct answer, so players
// can't just eliminate obviously-unrelated countries. We prefer countries
// from the same subregion (e.g. "Western Africa"); if that subregion doesn't
// have 5 other countries in it, we top up with countries from the broader
// region (e.g. "Africa") instead. As a last-resort safety net (only relevant
// for tiny custom datasets, not the full ~195-country UN list this ships
// with) we fall back to the entire pool so a round can never fail to
// generate 6 options.
// -----------------------------------------------------------------------------

/**
 * Fisher-Yates shuffle. Returns a new shuffled array; does not mutate input.
 */
function shuffle(array) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Pick `count` distractors for `correctCountry` out of `allCountries`.
 *
 * Selection order of preference:
 *   1. Other countries in the same subregion.
 *   2. If that's not enough, other countries in the same region (excluding
 *      ones already picked in step 1, and excluding the correct country).
 *   3. If STILL not enough (only possible with a very small dataset), any
 *      other remaining country in the full pool.
 *
 * @param {object} correctCountry - the country object the round is about.
 * @param {object[]} allCountries - the full country dataset.
 * @param {number} count - how many distractors to return (5 for this game).
 * @returns {object[]} array of `count` distractor country objects.
 */
function pickDistractors(correctCountry, allCountries, count = 5) {
  const others = allCountries.filter((c) => c.code !== correctCountry.code);

  const sameSubregion = others.filter(
    (c) => c.subregion === correctCountry.subregion
  );
  const sameRegionOnly = others.filter(
    (c) =>
      c.region === correctCountry.region &&
      c.subregion !== correctCountry.subregion
  );
  const everyoneElse = others.filter(
    (c) => c.region !== correctCountry.region
  );

  const picked = [];
  const pickedCodes = new Set();

  function takeFrom(pool) {
    const shuffled = shuffle(pool);
    for (const country of shuffled) {
      if (picked.length >= count) break;
      if (pickedCodes.has(country.code)) continue;
      picked.push(country);
      pickedCodes.add(country.code);
    }
  }

  takeFrom(sameSubregion);
  if (picked.length < count) takeFrom(sameRegionOnly);
  if (picked.length < count) takeFrom(everyoneElse); // safety net, should be unreachable with full dataset

  return picked.slice(0, count);
}

window.pickDistractors = pickDistractors;
window.shuffleArray = shuffle;
