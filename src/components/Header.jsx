import React from "react";
import { APP_NAME } from "../config";
import styles from "./Header.module.css";

const Header = ({ theme, onHelp, onToggleTheme }) => (
  <header className={styles.header}>
    <button type="button" className="icon-btn" onClick={onHelp} aria-label="How to use">
      ?
    </button>
    <div className={styles.title}>
      <h1>{APP_NAME}</h1>
      <div className="mono-label">Narrow it down</div>
    </div>
    <button
      type="button"
      className="icon-btn"
      onClick={onToggleTheme}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  </header>
);

export default Header;
