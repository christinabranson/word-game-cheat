import React from "react";
import { VALID_NUM_LETTERS } from "../config";
import styles from "./LengthPicker.module.css";

const LengthPicker = ({ value, onChange }) => (
  <div className={styles.picker} role="group" aria-label="Word length">
    {VALID_NUM_LETTERS.map((option) => (
      <button
        key={option}
        type="button"
        className={`${styles.pill} ${option === value ? styles.active : ""}`}
        onClick={() => onChange(option)}
        aria-pressed={option === value}
        aria-label={`${option} letters`}
      >
        {option}
      </button>
    ))}
  </div>
);

export default LengthPicker;
