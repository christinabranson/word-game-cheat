import { freshState } from "../cheat/reducer";
import { getKeyStatuses, hasClues, matchWords } from "../cheat/match";

const clues = (overrides = {}) => ({ ...freshState(5), ...overrides });
const WORDS = ["crane", "slate", "speed", "spend", "steep", "sheep", "stone", "shone"];

describe("# matchWords", () => {
  test("nothing matches until there is at least one clue", () => {
    expect(hasClues(clues())).toBe(false);
    expect(matchWords(WORDS, clues())).toEqual([]);
  });

  test("green letters must be at their position", () => {
    const green = ["s", "", "", "", ""];
    expect(matchWords(WORDS, clues({ green }))).toEqual([
      "slate", "speed", "spend", "steep", "sheep", "stone", "shone",
    ]);
    expect(matchWords(WORDS, clues({ green: ["", "t", "", "", ""] }))).toEqual([
      "steep", "stone",
    ]);
  });

  test("yellow letters must be in the word but not at that position", () => {
    // must contain e, but not as the 3rd letter (drops speed/spend/steep/sheep)
    const yellow = [[], [], ["e"], [], []];
    expect(matchWords(WORDS, clues({ yellow }))).toEqual(["crane", "slate", "stone", "shone"]);
    expect(matchWords(WORDS, clues({ yellow: [["s"], [], [], [], []] }))).toEqual([]);
  });

  test("gray letters are excluded everywhere", () => {
    expect(matchWords(WORDS, clues({ gray: ["e"] }))).toEqual([]);
    expect(matchWords(WORDS, clues({ gray: ["p"] }))).toEqual(["crane", "slate", "stone", "shone"]);
  });

  test("a gray letter that is also green/yellow is not excluded (duplicate letters)", () => {
    // An E is confirmed at position 3, but another E in the guess came back gray.
    const c = clues({ green: ["", "", "e", "", ""], gray: ["e"] });
    expect(matchWords(WORDS, c)).toEqual(["speed", "spend", "steep", "sheep"]);
  });

  test("combined clues narrow the list", () => {
    const c = clues({
      green: ["s", "", "", "", ""],
      yellow: [[], ["e"], [], [], []],
      gray: ["h", "l"],
    });
    // starts with s, has e (not 2nd), no h or l -> slate/sheep/shone are out
    expect(matchWords(WORDS, c)).toEqual(["speed", "spend", "steep", "stone"]);
  });
});

describe("# getKeyStatuses", () => {
  test("green beats yellow beats gray", () => {
    const c = clues({
      green: ["a", "", "", "", ""],
      yellow: [["a", "b"], [], [], [], []],
      gray: ["a", "b", "c"],
    });
    expect(getKeyStatuses(c)).toEqual({ a: "green", b: "yellow", c: "gray" });
  });
});
