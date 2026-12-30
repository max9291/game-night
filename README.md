# Game Night

Party games for one phone and a group of friends. Plain HTML, CSS and JavaScript, with no build step.

## Games

**Imposter / Mr. White** (3 to 16 players). Everyone sees the category. Civilians also see the word, Mr. White gets no word, and optional Undercover players get a similar word without being told. Give clues, vote, and catch them.

**Fake Number** (3 to 16 players). Everyone secretly answers the same question with a number. One player only sees a range and has to make up a number that fits. Compare answers, then vote.

## Run it

Open `index.html` in a browser.

## Add words

Edit `imposter/words.js`. Each line is a pair of related words, `A|B`.

## Add questions

Edit `range/questions.js`. Each line is `low|high|question`. The range is what the imposter sees.

## Add a game

Make a folder with its own `index.html` (shared helpers are in `common.js`), then add it to the `GAMES` list in `index.html`.
