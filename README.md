# Beat White Control

Beat White Control is a Magic: The Gathering Three Card Blind (3CB) puzzle.
Your opponent plays Black Lotus, Elite Spellbinder, and Solitude.
You have Black Lotus and City of Traitors. Choose a third card that wins
both on the play and on the draw for a 6–0 (WW) result.

[Play Beat White Control](https://markma7373.github.io/beatwhitecontrol/)

## How to play

Enter an English card name and press **Check**, or select a Scryfall suggestion
to check it immediately. For double-faced answers, you can enter the front
name or the full name with both faces. Hints use only the front name.

Your browser saves solved answers locally under `beatwhitecontrol:solved:v1`.
Use **Reset progress** to start over. You can also share your progress as
text or download an image named `beatwhitecontrol-progress.png`.

The [Rules](rule.html) show the two decks. The [Notes](note.html) explain the
answer hints and how progress is saved.

## Maintain the answer list

Each entry in [answers.js](answers.js) contains a `code` and a `hashes` array.

- Start the code with `C` (colorless), `W` (white), `U` (blue), `B` (black),
  `R` (red), `G` (green), `Z` (multicolor), `A` (artifact), or `L` (land).
- Append the word lengths from the English name, separated by underscores.
  Count punctuation as part of the word. Use a suffix such as `b` to distinguish
  entries with the same code.
- For each accepted name, apply Unicode NFKC normalization, trim leading and
  trailing whitespace, and convert to lowercase. Encode the result as UTF-8 and
  store its SHA-256 digest as lowercase hexadecimal. Keep the English name’s
  hash first because saved progress uses it as the answer’s identifier.

Keep each color group in [answers.js](answers.js) in alphabetical order by
English card name (A–Z, ignoring case and punctuation). Insert new entries in
their alphabetical position before publishing. Keep plaintext names out of the file.
The game groups entries in `CWUBRGZAL` order and preserves their order within
each group for both the answer table and shared progress. Answer checking runs
in the browser against the public hashes.
