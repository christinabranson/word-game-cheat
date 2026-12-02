import React from "react";
import { APP_NAME, LINKS } from "../config";
import Modal from "./Modal/Modal";
import styles from "./HelpModal.module.css";

const HelpModal = ({ onClose }) => (
  <Modal label="How to use" onClose={onClose} maxWidth={440}>
    <h2 className={styles.title}>How to use</h2>
    <ol className={styles.steps}>
      <li>
        Play your real word game (we recommend{" "}
        <a href={LINKS.game} target="_blank" rel="noreferrer">Word Game Clone</a>) and pick the
        same word length above.
      </li>
      <li>
        Tap a position, set <b>Green</b> and tap the letter that was right there.
      </li>
      <li>
        Set <b>Yellow</b>, select the position where it was wrong, and tap the letter. Repeat
        for each position it can’t be in.
      </li>
      <li>
        Set <b>Gray</b> and tap letters that aren’t in the word.
      </li>
      <li>Matches update as you go. More clues, fewer words.</li>
    </ol>
    <div className={styles.about}>
      <p>
        {APP_NAME} is an open-source companion to Word Game Clone. Check it out on{" "}
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>.
      </p>
      <p>
        Words come from the Tournament Word &amp; ENABLE lists at{" "}
        <a href={LINKS.wordLists} target="_blank" rel="noreferrer">
          Natural Language Corpus Data: Beautiful Data
        </a>
        . Sorry in advance for any weirdness there.
      </p>
    </div>
    <button type="button" className={`btn-primary ${styles.close}`} onClick={onClose}>
      Got it
    </button>
  </Modal>
);

export default HelpModal;
