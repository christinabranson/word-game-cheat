import { DEFAULT_NUM_LETTERS } from "../config";

export const CLUE_ACTIONS = {
  RESET: "clues/reset",
  RESTORE: "clues/restore",
  SET_MODE: "clues/setMode",
  SELECT: "clues/select",
  PRESS_LETTER: "clues/pressLetter",
  CLEAR_POSITION: "clues/clearPosition",
};

export const freshState = (numLetters = DEFAULT_NUM_LETTERS) => ({
  numLetters,
  mode: "green", // green | yellow | gray
  selected: 0,
  green: Array(numLetters).fill(""), // letter known to be at this position
  yellow: Array.from({ length: numLetters }, () => []), // letters in the word, but NOT here
  gray: [], // letters not in the word anywhere
});

const toggle = (list, item) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

export const clueReducer = (state, action) => {
  switch (action.type) {
    case CLUE_ACTIONS.RESET:
      return freshState(action.payload.numLetters ?? state.numLetters);
    case CLUE_ACTIONS.RESTORE:
      return action.payload;
    case CLUE_ACTIONS.SET_MODE:
      return { ...state, mode: action.payload.mode };
    case CLUE_ACTIONS.SELECT:
      return { ...state, selected: action.payload.index };
    case CLUE_ACTIONS.PRESS_LETTER: {
      const { letter } = action.payload;
      const i = state.selected;
      if (state.mode === "gray") {
        return { ...state, gray: toggle(state.gray, letter) };
      }
      if (state.mode === "green") {
        const green = [...state.green];
        green[i] = green[i] === letter ? "" : letter;
        // Auto-advance after placing a letter (but not past the last position).
        const selected = green[i] && i < state.numLetters - 1 ? i + 1 : i;
        return { ...state, green, selected };
      }
      const yellow = state.yellow.map((list, index) =>
        index === i ? toggle(list, letter) : list
      );
      return { ...state, yellow };
    }
    case CLUE_ACTIONS.CLEAR_POSITION: {
      const i = state.selected;
      const green = [...state.green];
      green[i] = "";
      const yellow = state.yellow.map((list, index) => (index === i ? [] : list));
      return { ...state, green, yellow };
    }
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};

/** Guards against corrupt/stale saved data. */
export const isValidSavedState = (s) =>
  !!s &&
  Number.isInteger(s.numLetters) &&
  ["green", "yellow", "gray"].includes(s.mode) &&
  Number.isInteger(s.selected) &&
  s.selected >= 0 &&
  s.selected < s.numLetters &&
  Array.isArray(s.green) &&
  s.green.length === s.numLetters &&
  Array.isArray(s.yellow) &&
  s.yellow.length === s.numLetters &&
  s.yellow.every(Array.isArray) &&
  Array.isArray(s.gray);
