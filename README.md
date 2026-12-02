# Word Game Cheat

## Just a tool to help you cheat at word-game-clone

This is a companion to **Word Game Clone** ([Github](https://github.com/christinabranson/word-game-clone)).

Play Word Game Clone at https://christinab.dev/word-game-clone/

The cheat tool is available at https://christinab.dev/word-game-cheat/

![alt text](screenshot.png "Cheat tool screenshot")

## How it works

Tell the tool what you've learned from a real game, one clue at a time, and it lists the words that could still fit. Matches update live as you go.

- **Green**: this letter is right at the selected position. The selection moves to the next position automatically.
- **Yellow**: this letter is in the word, but *not* at the selected position. You can add several per position.
- **Gray**: this letter isn't in the word anywhere.

Tap a letter again to clear it. On a desktop keyboard, letters apply the active clue type, Backspace clears the selected position, and the arrow keys move between positions. Your clues are saved in the browser, so a refresh won't lose them.

Words can be 4 to 10 letters long.

## The Code

Built in React. Styling is plain CSS: design tokens live in `src/styles/theme.css` (light and dark themes) and each component has its own CSS Module. The product name and localStorage keys are in `src/config.js`.

The matching logic is pure and tested: `src/cheat/match.js` (which words fit the clues) and `src/cheat/reducer.js` (how each tap changes the clues). Run the tests with `npm test`.

This site and Word Game Clone share an origin, so the theme choice (`wgc-theme`) carries over between them.

The available words were generated with a small Python program located in `python-converter` which takes large lists of words for Scrabble tournament purposes, and creates files for various word lengths.

## Deploying

`npm run deploy` builds the app and publishes it to the `gh-pages` branch. Run it from `master` after merging.
