import { CLUE_ACTIONS, clueReducer, freshState, isValidSavedState } from "../cheat/reducer";

const press = (state, letter) =>
  clueReducer(state, { type: CLUE_ACTIONS.PRESS_LETTER, payload: { letter } });
const setMode = (state, mode) =>
  clueReducer(state, { type: CLUE_ACTIONS.SET_MODE, payload: { mode } });
const select = (state, index) =>
  clueReducer(state, { type: CLUE_ACTIONS.SELECT, payload: { index } });

describe("# clueReducer", () => {
  test("green sets the tile and auto-advances; tapping again clears it", () => {
    let s = press(freshState(5), "a");
    expect(s.green[0]).toBe("a");
    expect(s.selected).toBe(1);
    s = select(s, 0);
    s = press(s, "a");
    expect(s.green[0]).toBe("");
    expect(s.selected).toBe(0);
  });

  test("green does not advance past the last position", () => {
    let s = select(freshState(4), 3);
    s = press(s, "z");
    expect(s.green[3]).toBe("z");
    expect(s.selected).toBe(3);
  });

  test("yellow is per position, allows several letters, and toggles", () => {
    let s = setMode(freshState(5), "yellow");
    s = press(s, "a");
    s = press(s, "b");
    s = select(s, 2);
    s = press(s, "a");
    expect(s.yellow).toEqual([["a", "b"], [], ["a"], [], []]);
    s = press(s, "a");
    expect(s.yellow[2]).toEqual([]);
  });

  test("gray is global, not per position, and toggles", () => {
    let s = setMode(freshState(5), "gray");
    s = press(s, "q");
    s = select(s, 3);
    s = press(s, "x");
    expect(s.gray).toEqual(["q", "x"]);
    s = press(s, "q");
    expect(s.gray).toEqual(["x"]);
  });

  test("clear position removes green and yellow at the selected position only", () => {
    let s = press(freshState(5), "a"); // green[0]=a, selected 1
    s = setMode(s, "yellow");
    s = press(s, "b"); // yellow[1]=[b]
    s = clueReducer(s, { type: CLUE_ACTIONS.CLEAR_POSITION });
    expect(s.yellow[1]).toEqual([]);
    expect(s.green[0]).toBe("a");
  });

  test("reset and length change re-initialize all clues", () => {
    let s = setMode(press(freshState(5), "a"), "gray");
    s = press(s, "z");
    s = clueReducer(s, { type: CLUE_ACTIONS.RESET, payload: { numLetters: 7 } });
    expect(s).toEqual(freshState(7));
  });
});

describe("# isValidSavedState", () => {
  test("accepts fresh state and rejects mismatched or corrupt data", () => {
    expect(isValidSavedState(freshState(6))).toBe(true);
    expect(isValidSavedState({ ...freshState(6), green: ["a"] })).toBe(false);
    expect(isValidSavedState({ ...freshState(6), selected: 6 })).toBe(false);
    expect(isValidSavedState(null)).toBe(false);
  });
});
