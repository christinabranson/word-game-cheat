export const hasClues = (clues) =>
  clues.green.some(Boolean) || clues.yellow.some((list) => list.length > 0) || clues.gray.length > 0;

/** Letters we know are in the word (green or yellow), as a Set. */
export const getRequiredLetters = (clues) => {
  const required = new Set();
  clues.green.forEach((letter) => letter && required.add(letter));
  clues.yellow.forEach((list) => list.forEach((letter) => required.add(letter)));
  return required;
};

/**
 * A word matches when, for every position i:
 *  - it has the green letter at i, if one is set
 *  - its letter at i is not one of the yellow ("in the word, not here") letters for i
 *  - it contains every green/yellow letter somewhere
 *  - it contains no gray letter, unless that letter is also green/yellow
 *    (this keeps duplicate-letter words like "speed" matchable when one E is gray)
 * With no clues at all, nothing matches.
 */
export const matchWords = (words, clues) => {
  if (!hasClues(clues)) return [];
  const required = getRequiredLetters(clues);
  const gray = new Set(clues.gray);

  return words.filter((word) => {
    for (let i = 0; i < clues.numLetters; i++) {
      const letter = word[i];
      if (clues.green[i] && letter !== clues.green[i]) return false;
      if (clues.yellow[i].includes(letter)) return false;
      if (gray.has(letter) && !required.has(letter)) return false;
    }
    for (const letter of required) {
      if (!word.includes(letter)) return false;
    }
    return true;
  });
};

/** Best status of a letter for coloring the keyboard: green > yellow > gray. */
export const getKeyStatuses = (clues) => {
  const statuses = {};
  clues.gray.forEach((letter) => {
    statuses[letter] = "gray";
  });
  clues.yellow.forEach((list) =>
    list.forEach((letter) => {
      statuses[letter] = "yellow";
    })
  );
  clues.green.forEach((letter) => {
    if (letter) statuses[letter] = "green";
  });
  return statuses;
};
