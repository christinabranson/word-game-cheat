import React from "react";
import styles from "./CluePanel.module.css";

const ROWS = ["qwertyuiop".split(""), "asdfghjkl".split(""), "zxcvbnm".split("")];

const MODES = [
  { id: "green", label: "Green", swatch: "var(--good)" },
  { id: "yellow", label: "Yellow", swatch: "var(--near)" },
  { id: "gray", label: "Gray", swatch: "var(--miss)" },
];

const getHint = (mode, selected) => {
  const position = selected + 1;
  if (mode === "green") return `Tap the letter that is right at position ${position}.`;
  if (mode === "yellow") {
    return `Tap letters that are in the word but NOT at position ${position}.`;
  }
  return "Tap letters that are not in the word anywhere.";
};

const STATUS_LABEL = { green: "placed", yellow: "in word, not here", gray: "not in word" };

const CluePanel = ({ mode, selected, keyStatuses, onMode, onLetter, onClearPosition, onReset }) => (
  <section className={styles.section} aria-labelledby="step-2">
    <h2 id="step-2" className={`mono-label ${styles.label}`}>
      2 · What did the letter do?
    </h2>
    <div className={styles.modes} role="group" aria-label="Clue type">
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`${styles.mode} ${mode === m.id ? styles.modeActive : ""}`}
          onClick={() => onMode(m.id)}
          aria-pressed={mode === m.id}
        >
          <span className={styles.swatch} style={{ background: m.swatch }} aria-hidden="true" />
          {m.label}
        </button>
      ))}
    </div>
    <p className={styles.hint}>{getHint(mode, selected)}</p>

    <div className={styles.keyboard} role="group" aria-label="Letters">
      {ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`${styles.row} ${rowIndex === 1 ? styles.row2 : ""} ${
            rowIndex === 2 ? styles.row3 : ""
          }`}
        >
          {row.map((letter) => {
            const status = keyStatuses[letter];
            return (
              <button
                key={letter}
                type="button"
                className={`${styles.key} ${status ? styles[status] : ""}`}
                onClick={() => onLetter(letter)}
                aria-label={status ? `${letter}, ${STATUS_LABEL[status]}` : letter}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>

    <div className={styles.actions}>
      <button type="button" className="pill" onClick={onClearPosition}>
        Clear position
      </button>
      <button type="button" className="pill" onClick={onReset}>
        Reset all
      </button>
    </div>
  </section>
);

export default CluePanel;
