import React from "react";
import { MAX_SHOWN_MATCHES } from "../config";
import styles from "./Results.module.css";

export const getResultsCopy = ({ hasClues, count, loading, error }) => {
  if (error) {
    return { heading: "Couldn’t load words", note: "Check your connection and reload the page." };
  }
  if (!hasClues) {
    return { heading: "Add a clue", note: "Matches appear here once you enter what you know." };
  }
  if (loading) return { heading: "Loading words…", note: "" };
  const heading = `${count} ${count === 1 ? "match" : "matches"}`;
  if (count === 0) return { heading, note: "Nothing fits. Check your yellows and grays." };
  if (count > MAX_SHOWN_MATCHES) {
    return {
      heading,
      note: `Showing ${MAX_SHOWN_MATCHES} of ${count}. Add more clues to narrow it down.`,
    };
  }
  return { heading, note: "" };
};

const Results = ({ matches, hasClues, numLetters, loading, error }) => {
  const { heading, note } = getResultsCopy({
    hasClues,
    count: matches.length,
    loading,
    error,
  });
  const shown = matches.slice(0, MAX_SHOWN_MATCHES);

  return (
    <section className={styles.section} aria-labelledby="results-heading">
      <div className={styles.top}>
        <h2 id="results-heading" className={styles.heading} aria-live="polite">
          {heading}
        </h2>
        <div className="mono-label">{numLetters} letters</div>
      </div>
      {shown.length > 0 && (
        <ul className={styles.words}>
          {shown.map((word) => (
            <li key={word} className={styles.word}>
              {word}
            </li>
          ))}
        </ul>
      )}
      {note && <p className={styles.note}>{note}</p>}
    </section>
  );
};

export default Results;
