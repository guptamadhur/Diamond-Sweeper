# Diamond Sweeper

Use Node.js 24 and run `npm ci` followed by `npm start`.
Run `npm test` for regression checks and `npm run build` for a production build in `build/`.

Open `/Diamond-Sweeper/` on port 3000. Save game stores the current position in this browser. New game clears it. The production build supports offline play after the service worker has installed.

The goal of this exercise is to build a game.

The rules of the game are as follows:

* The game board has 8x8 squares (initially, all represented by question marks)
* There are 8 diamonds hidden on the board, each diamond behind one of the squares
* When the user clicks on a square
    * If the square was hiding a diamond, the diamond appears
    * Otherwise, the square is opened, and blank
* The game ends when all diamonds are found. The user's score is the number of squares still left unturned.

## Advanced: Adding Hints

Part II of this problem adds the ability to add hints to empty squares

* When the user clicks on a square
    * If the square was not a diamond, then an arrow appears, pointing towards the nearest diamond
    * Any arrows that were previously show become hidden
