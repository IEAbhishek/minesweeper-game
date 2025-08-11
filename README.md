# Minesweeper Game

A classic Minesweeper game built with HTML, CSS, and JavaScript. Features a modern, responsive design with multiple difficulty levels, comprehensive flag system, and extensive testing.

## Features

- **Three Difficulty Levels:**
  - Beginner: 9x9 grid with 10 mines
  - Intermediate: 16x16 grid with 40 mines
  - Expert: 16x30 grid with 99 mines

- **Game Mechanics:**
  - Left-click to reveal cells
  - Right-click to place/remove flags
  - Automatic neighbor cell revelation for empty cells
  - Mine counter and flag counter
  - Game timer
  - Win/lose detection

- **Modern UI:**
  - Clean, gradient design
  - Responsive layout for mobile and desktop
  - Smooth animations and hover effects
  - Color-coded numbers for better visibility
  - Small black circle symbols (⚫) for mines
  - Flag emojis (🚩) for flagged cells
  - Clear flag usage instructions

- **Code Quality:**
  - Comprehensive JSDoc comments explaining all functionality
  - Clean, maintainable ES6+ code structure
  - Extensive test suite covering all game mechanics

## How to Play

1. **Start the Game:** Click any cell to begin. The first click is always safe.

2. **Reveal Cells:** Left-click on cells to reveal them.
   - Numbers show how many mines are adjacent to that cell
   - Empty cells automatically reveal their neighbors

3. **Flag Mines:** Right-click to place a flag on suspected mine locations.
   - Use flags to mark cells you think contain mines
   - Right-click again to remove a flag
   - **Strategy:** Use flags to mark known mine locations and help you plan your next moves

4. **Win Condition:** Reveal all non-mine cells to win the game.

5. **Lose Condition:** Click on a mine to lose the game.

## Flag System

The flag system is a crucial strategic element in Minesweeper:

- **🚩 Right-click** on a cell to place a flag when you suspect it contains a mine
- **🚩 Right-click again** on a flagged cell to remove the flag if you change your mind
- **Strategy:** Use flags to mark known mine locations and help you plan your next moves
- Flagged cells cannot be revealed by left-clicking
- The mine counter shows remaining mines (decreases when you flag cells)

## Controls

- **Left Mouse Button:** Reveal cell
- **Right Mouse Button:** Place/remove flag
- **New Game Button:** Start a new game
- **Difficulty Selector:** Choose game difficulty

## Game Rules

- Numbers indicate the count of mines in adjacent cells (including diagonals)
- Empty cells (no adjacent mines) automatically reveal their neighbors
- You can flag cells you suspect contain mines
- The game ends when you either hit a mine or reveal all safe cells
- First click is always safe (mines are placed after the first move)

## Technical Details

- **Frontend:** Pure HTML, CSS, and JavaScript
- **No Dependencies:** Runs entirely in the browser
- **Responsive Design:** Works on desktop, tablet, and mobile devices
- **Modern JavaScript:** Uses ES6+ features and classes
- **CSS Grid:** Dynamic board generation based on difficulty
- **Code Documentation:** Comprehensive JSDoc comments for all methods
- **Testing:** Full test suite covering all game functionality

## Testing

The game includes a comprehensive test suite (`test.js`) that covers:

- Game initialization and configuration
- Difficulty level switching
- Board creation and structure
- Mine placement logic
- Neighbor mine calculation
- Cell revelation mechanics
- Flag system functionality
- Win/lose conditions
- Edge cases and error handling
- Timer functionality

### Running Tests

1. **In Browser Console:**
   ```javascript
   // After loading the game
   const testSuite = new MinesweeperTests();
   testSuite.runAllTests();
   ```

2. **Auto-run:** Tests automatically run when the page loads if the Minesweeper class is available

3. **Individual Tests:** You can run specific test categories:
   ```javascript
   const testSuite = new MinesweeperTests();
   testSuite.testGameInitialization();
   testSuite.testFlagSystem();
   ```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Getting Started

1. Download or clone the repository
2. Open `index.html` in your web browser
3. Start playing!

## File Structure

```
Minesweeper/
├── index.html      # Main HTML structure with flag instructions
├── styles.css      # Game styling and responsive design
├── script.js       # Game logic with comprehensive comments
├── test.js         # Complete test suite
└── README.md       # This file
```

## Code Documentation

The JavaScript code is thoroughly documented with JSDoc comments explaining:

- **Class Methods:** Purpose, parameters, and return values
- **Game Logic:** How each system works (mines, flags, revelation)
- **Data Structures:** Purpose of each property and collection
- **Algorithms:** Mine placement, neighbor calculation, auto-revelation
- **Event Handling:** User interaction and game flow

## Customization

You can easily modify the game by:
- Changing colors in `styles.css`
- Adjusting difficulty settings in `script.js`
- Modifying cell sizes and spacing
- Adding new features like high scores or sound effects
- Extending the test suite for new functionality

## License

This project is open source and available under the MIT License.

Enjoy playing Minesweeper! 🎮
