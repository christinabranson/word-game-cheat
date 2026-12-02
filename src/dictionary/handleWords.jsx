const wordListCache = {};

/** Loads (and caches) the lowercase word list for a given length. */
export const getWords = (numLetters) => {
  if (!wordListCache[numLetters]) {
    const url = `${process.env.PUBLIC_URL}/words/${numLetters}.json`;
    wordListCache[numLetters] = fetch(url, { headers: { Accept: "application/json" } })
      .then((r) => r.json())
      .then((json) => json.words)
      .catch((error) => {
        delete wordListCache[numLetters];
        throw error;
      });
  }
  return wordListCache[numLetters];
};
