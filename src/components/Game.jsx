import React, { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { DEFAULT_NUM_LETTERS, STORAGE_KEYS } from "../config";
import { getWords } from "../dictionary/handleWords";
import { getKeyStatuses, hasClues, matchWords } from "../cheat/match";
import {
  CLUE_ACTIONS,
  clueReducer,
  freshState,
  isValidSavedState,
} from "../cheat/reducer";
import { useTheme } from "../hooks/useTheme";
import CluePanel from "./CluePanel";
import Header from "./Header";
import HelpModal from "./HelpModal";
import LengthPicker from "./LengthPicker";
import PositionBoard from "./PositionBoard";
import Results from "./Results";
import styles from "./Game.module.css";

const loadInitialState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.clues));
    if (isValidSavedState(saved)) return saved;
  } catch (e) {
    /* ignore corrupt data */
  }
  return freshState(DEFAULT_NUM_LETTERS);
};

const Game = () => {
  const [clues, dispatch] = useReducer(clueReducer, undefined, loadInitialState);
  const { theme, toggleTheme } = useTheme();
  const [helpOpen, setHelpOpen] = useState(false);
  const [words, setWords] = useState({ numLetters: null, list: [], error: false });

  // Load the word list for the current length.
  useEffect(() => {
    let cancelled = false;
    getWords(clues.numLetters)
      .then((list) => !cancelled && setWords({ numLetters: clues.numLetters, list, error: false }))
      .catch(() => !cancelled && setWords({ numLetters: clues.numLetters, list: [], error: true }));
    return () => {
      cancelled = true;
    };
  }, [clues.numLetters]);

  // Keep clue state across reloads.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.clues, JSON.stringify(clues));
    } catch (e) {
      /* storage unavailable */
    }
  }, [clues]);

  const loading = words.numLetters !== clues.numLetters;
  const cluesGiven = hasClues(clues);
  const matches = useMemo(
    () => (loading || !cluesGiven ? [] : matchWords(words.list, clues)),
    [loading, cluesGiven, words.list, clues]
  );
  const keyStatuses = useMemo(() => getKeyStatuses(clues), [clues]);

  const pressLetter = useCallback(
    (letter) => dispatch({ type: CLUE_ACTIONS.PRESS_LETTER, payload: { letter } }),
    []
  );
  const clearPosition = useCallback(() => dispatch({ type: CLUE_ACTIONS.CLEAR_POSITION }), []);
  const reset = useCallback(
    (numLetters) => dispatch({ type: CLUE_ACTIONS.RESET, payload: { numLetters } }),
    []
  );
  const select = useCallback(
    (index) => dispatch({ type: CLUE_ACTIONS.SELECT, payload: { index } }),
    []
  );

  // Physical keyboard: letters apply the active clue type, Backspace clears the position,
  // arrows move between positions.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || helpOpen) return;
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault();
        pressLetter(e.key.toLowerCase());
      } else if (e.key === "Backspace") {
        e.preventDefault();
        clearPosition();
      } else if (e.key === "ArrowLeft" && clues.selected > 0) {
        select(clues.selected - 1);
      } else if (e.key === "ArrowRight" && clues.selected < clues.numLetters - 1) {
        select(clues.selected + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [helpOpen, clues.selected, clues.numLetters, pressLetter, clearPosition, select]);

  const handleChangeLength = (numLetters) => {
    if (numLetters !== clues.numLetters) reset(numLetters);
  };

  return (
    <div className={styles.app}>
      <Header theme={theme} onHelp={() => setHelpOpen(true)} onToggleTheme={toggleTheme} />
      <main className={styles.main}>
        <LengthPicker value={clues.numLetters} onChange={handleChangeLength} />
        <PositionBoard clues={clues} onSelect={select} />
        <CluePanel
          mode={clues.mode}
          selected={clues.selected}
          keyStatuses={keyStatuses}
          onMode={(mode) => dispatch({ type: CLUE_ACTIONS.SET_MODE, payload: { mode } })}
          onLetter={pressLetter}
          onClearPosition={clearPosition}
          onReset={() => reset(clues.numLetters)}
        />
        <Results
          matches={matches}
          hasClues={cluesGiven}
          numLetters={clues.numLetters}
          loading={loading}
          error={words.error}
        />
      </main>
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
    </div>
  );
};

export default Game;
