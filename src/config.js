// Single place for the product name and storage keys, so renaming is a one-line change.
export const APP_NAME = "Word Game Cheat";

export const VALID_NUM_LETTERS = [4, 5, 6, 7, 8, 9, 10];
export const DEFAULT_NUM_LETTERS = 5;
export const MAX_SHOWN_MATCHES = 60;

// This site and Word Game Clone share an origin, so using the same theme key
// means a light/dark choice carries over between the two.
export const STORAGE_KEYS = {
  theme: "wgc-theme",
  clues: "wgc-cheat",
};

export const LINKS = {
  game: "https://christinab.dev/word-game-clone/",
  github: "https://github.com/christinabranson/word-game-cheat",
  wordLists: "https://norvig.com/ngrams/",
};
