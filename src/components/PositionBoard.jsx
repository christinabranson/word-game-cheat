import React from "react";
import styles from "./PositionBoard.module.css";

const sizeClass = (n) => (n > 8 ? styles.small : n > 6 ? styles.medium : styles.large);

const PositionBoard = ({ clues, onSelect }) => {
  const n = clues.numLetters;
  return (
    <section
      className={styles.section}
      style={{ maxWidth: Math.min(640, n * 72 + 32) }}
      aria-labelledby="step-1"
    >
      <h2 id="step-1" className={`mono-label ${styles.label}`}>
        1 · Pick a position, then a letter
      </h2>
      <div
        className={styles.grid}
        style={{
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          gap: n > 8 ? 4 : 6,
        }}
      >
        {clues.green.map((letter, i) => {
          const selected = clues.selected === i;
          const yellow = clues.yellow[i];
          return (
            <div key={i} className={styles.column}>
              <button
                type="button"
                className={`${styles.tile} ${sizeClass(n)} ${letter ? styles.filled : ""} ${
                  selected ? styles.selected : ""
                }`}
                onClick={() => onSelect(i)}
                aria-pressed={selected}
                aria-label={`Position ${i + 1}${letter ? `, ${letter} correct` : ", empty"}${
                  yellow.length ? `, not here: ${yellow.join(", ")}` : ""
                }`}
              >
                {letter}
              </button>
              <div className={styles.chips} aria-hidden="true">
                {yellow.map((y) => (
                  <span key={y} className={styles.chip}>
                    {y}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PositionBoard;
