/**
 * Minesweeper Game Class
 * A complete implementation of the classic Minesweeper game
 * Features: multiple difficulty levels, flag system, timer, and responsive design
 */
class Minesweeper {
    constructor() {
        // Game configuration for different difficulty levels
        this.difficulties = {
            beginner: { rows: 9, cols: 9, mines: 10 },
            intermediate: { rows: 16, cols: 16, mines: 40 },
            expert: { rows: 16, cols: 30, mines: 99 }
        };
        
        // Game state variables
        this.currentDifficulty = 'beginner';
        this.gameBoard = [];                    // 2D array storing cell objects
        this.minePositions = new Set();         // Set of mine coordinates
        this.revealedCells = new Set();         // Set of revealed cell coordinates
        this.flaggedCells = new Set();          // Set of flagged cell coordinates
        this.gameStarted = false;               // Whether the first move has been made
        this.gameOver = false;                  // Whether the game has ended
        this.timer = 0;                         // Game timer in seconds
        this.timerInterval = null;              // Timer interval reference
        
        // Initialize the game and set up event listeners
        this.initializeGame();
        this.setupEventListeners();
    }

    /**
     * Initialize game with current difficulty settings
     * Sets up board dimensions and mine count
     */
    initializeGame() {
        const config = this.difficulties[this.currentDifficulty];
        this.rows = config.rows;
        this.cols = config.cols;
        this.totalMines = config.mines;
        this.remainingMines = this.totalMines;
        
        this.resetGame();
        this.updateDisplay();
    }

    /**
     * Reset the game to initial state
     * Clears all game data and creates a new board
     */
    resetGame() {
        // Clear all game state
        this.gameBoard = [];
        this.minePositions.clear();
        this.revealedCells.clear();
        this.flaggedCells.clear();
        this.gameStarted = false;
        this.gameOver = false;
        this.timer = 0;
        
        // Stop timer if running
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        this.createBoard();
        this.updateDisplay();
        this.updateGameStatus('playing', 'Click any cell to start the game!');
    }

    /**
     * Create the game board DOM elements
     * Generates a grid of clickable cells
     */
    createBoard() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';
        
        // Set CSS grid columns based on board width
        gameBoard.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
        
        // Create cells for each position
        for (let row = 0; row < this.rows; row++) {
            this.gameBoard[row] = [];
            for (let col = 0; col < this.cols; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                // Add click event for revealing cells
                cell.addEventListener('click', (e) => this.handleCellClick(row, col));
                
                // Add right-click event for flagging cells
                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    this.handleRightClick(row, col);
                });
                
                gameBoard.appendChild(cell);
                
                // Store cell data object
                this.gameBoard[row][col] = {
                    element: cell,
                    isMine: false,
                    neighborMines: 0,
                    isRevealed: false,
                    isFlagged: false
                };
            }
        }
    }

    /**
     * Place mines randomly on the board
     * Ensures the first clicked cell is never a mine
     * @param {number} firstRow - Row of first clicked cell
     * @param {number} firstCol - Column of first clicked cell
     */
    placeMines(firstRow, firstCol) {
        // Collect all possible positions except the first clicked cell
        const positions = [];
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (row !== firstRow || col !== firstCol) {
                    positions.push([row, col]);
                }
            }
        }
        
        // Fisher-Yates shuffle algorithm for random mine placement
        for (let i = positions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [positions[i], positions[j]] = [positions[j], positions[i]];
        }
        
        // Place mines in shuffled positions
        for (let i = 0; i < this.totalMines; i++) {
            const [row, col] = positions[i];
            this.gameBoard[row][col].isMine = true;
            this.minePositions.add(`${row},${col}`);
        }
        
        // Calculate neighbor mine counts for all cells
        this.calculateNeighborMines();
    }

    /**
     * Calculate the number of adjacent mines for each cell
     * Used to display numbers on revealed cells
     */
    calculateNeighborMines() {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                if (!this.gameBoard[row][col].isMine) {
                    let count = 0;
                    
                    // Check all 8 adjacent cells (including diagonals)
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            const nr = row + dr;
                            const nc = col + dc;
                            
                            // Ensure neighbor is within board bounds
                            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                                if (this.gameBoard[nr][nc].isMine) {
                                    count++;
                                }
                            }
                        }
                    }
                    this.gameBoard[row][col].neighborMines = count;
                }
            }
        }
    }

    /**
     * Handle left-click on a cell
     * Reveals the cell and starts the game if it's the first move
     * @param {number} row - Row of clicked cell
     * @param {number} col - Column of clicked cell
     */
    handleCellClick(row, col) {
        // Don't allow clicks on flagged cells or after game over
        if (this.gameOver || this.gameBoard[row][col].isFlagged) {
            return;
        }

        // Start the game on first click
        if (!this.gameStarted) {
            this.startGame(row, col);
        }

        // Check if clicked cell contains a mine
        if (this.gameBoard[row][col].isMine) {
            this.revealMine(row, col);
            this.endGame(false);
        } else {
            // Reveal the cell and check for win
            this.revealCell(row, col);
            if (this.checkWin()) {
                this.endGame(true);
            }
        }
        
        this.updateDisplay();
    }

    /**
     * Handle right-click on a cell
     * Toggles flag placement on cells
     * @param {number} row - Row of right-clicked cell
     * @param {number} col - Column of right-clicked cell
     */
    handleRightClick(row, col) {
        // Don't allow flagging revealed cells or after game over
        if (this.gameOver || this.gameBoard[row][col].isRevealed) {
            return;
        }

        const cell = this.gameBoard[row][col];
        
        // Toggle flag state
        if (cell.isFlagged) {
            cell.isFlagged = false;
            this.flaggedCells.delete(`${row},${col}`);
            this.remainingMines++;
        } else {
            cell.isFlagged = true;
            this.flaggedCells.add(`${row},${col}`);
            this.remainingMines--;
        }
        
        this.updateDisplay();
    }

    /**
     * Start the game after first move
     * Places mines and starts the timer
     * @param {number} firstRow - Row of first clicked cell
     * @param {number} firstCol - Column of first clicked cell
     */
    startGame(firstRow, firstCol) {
        this.gameStarted = true;
        this.placeMines(firstRow, firstCol);
        this.startTimer();
    }

    /**
     * Reveal a cell and its neighbors if it has no adjacent mines
     * Uses recursive algorithm for automatic neighbor revelation
     * @param {number} row - Row of cell to reveal
     * @param {number} col - Column of cell to reveal
     */
    revealCell(row, col) {
        // Don't reveal already revealed or flagged cells
        if (this.revealedCells.has(`${row},${col}`) || this.gameBoard[row][col].isFlagged) {
            return;
        }

        // Mark cell as revealed
        this.revealedCells.add(`${row},${col}`);
        const cell = this.gameBoard[row][col];
        cell.isRevealed = true;
        cell.element.classList.add('revealed');

        if (cell.neighborMines === 0) {
            // If no adjacent mines, recursively reveal all neighbors
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    const nr = row + dr;
                    const nc = col + dc;
                    
                    // Ensure neighbor is within bounds
                    if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                        this.revealCell(nr, nc);
                    }
                }
            }
        } else {
            // Display the number of adjacent mines
            cell.element.textContent = cell.neighborMines;
            cell.element.dataset.mines = cell.neighborMines;
        }
    }

    /**
     * Reveal a mine and all other mines on the board
     * Called when player loses the game
     * @param {number} row - Row of clicked mine
     * @param {number} col - Column of clicked mine
     */
    revealMine(row, col) {
        // Show the clicked mine
        this.gameBoard[row][col].element.classList.add('mine');
        this.gameBoard[row][col].element.textContent = '⚫';
        
        // Reveal all other mines on the board
        this.minePositions.forEach(pos => {
            const [r, c] = pos.split(',').map(Number);
            if (!this.gameBoard[r][c].isFlagged) {
                this.gameBoard[r][c].element.classList.add('mine');
                this.gameBoard[r][c].element.textContent = '⚫';
            }
        });
    }

    /**
     * Start the game timer
     * Updates every second
     */
    startTimer() {
        this.timerInterval = setInterval(() => {
            this.timer++;
            document.getElementById('timer').textContent = this.timer;
        }, 1000);
    }

    /**
     * End the game and show appropriate message
     * @param {boolean} won - Whether the player won
     */
    endGame(won) {
        this.gameOver = true;
        
        // Stop the timer
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        if (won) {
            this.updateGameStatus('win', 'Congratulations! You won! 🎉');
            
            // Automatically flag all mines correctly
            this.minePositions.forEach(pos => {
                const [row, col] = pos.split(',').map(Number);
                if (!this.gameBoard[row][col].isFlagged) {
                    this.gameBoard[row][col].isFlagged = true;
                    this.gameBoard[row][col].element.classList.add('flagged');
                    this.gameBoard[row][col].element.textContent = '🚩';
                }
            });
        } else {
            this.updateGameStatus('lose', 'Game Over! You hit a mine! 💥');
        }
    }

    /**
     * Check if the player has won the game
     * @returns {boolean} True if all non-mine cells are revealed
     */
    checkWin() {
        return this.revealedCells.size === (this.rows * this.cols - this.totalMines);
    }

    /**
     * Update the game display
     * Refreshes counters and cell appearances
     */
    updateDisplay() {
        // Update game info counters
        document.getElementById('mines-count').textContent = this.remainingMines;
        document.getElementById('flags-count').textContent = this.flaggedCells.size;
        
        // Update each cell's appearance
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const cell = this.gameBoard[row][col];
                const element = cell.element;
                
                // Reset cell appearance
                element.className = 'cell';
                element.textContent = '';
                element.removeAttribute('data-mines');
                
                // Apply appropriate styling based on cell state
                if (cell.isFlagged) {
                    element.classList.add('flagged');
                    element.textContent = '🚩';
                } else if (cell.isRevealed) {
                    element.classList.add('revealed');
                    if (cell.isMine) {
                        element.classList.add('mine');
                        element.textContent = '⚫';
                    } else if (cell.neighborMines > 0) {
                        element.textContent = cell.neighborMines;
                        element.dataset.mines = cell.neighborMines;
                    }
                }
                
                // If game is over and cell is a mine, always show it
                if (this.gameOver && cell.isMine && !cell.isFlagged) {
                    element.classList.add('mine');
                    element.textContent = '⚫';
                }
            }
        }
    }

    /**
     * Update the game status message and styling
     * @param {string} status - Status type (win, lose, playing)
     * @param {string} message - Status message to display
     */
    updateGameStatus(status, message) {
        const statusElement = document.getElementById('game-status');
        statusElement.textContent = message;
        statusElement.className = `game-status ${status}`;
    }

    /**
     * Set up event listeners for game controls
     * Handles new game button and difficulty selector
     */
    setupEventListeners() {
        // New game button
        document.getElementById('new-game-btn').addEventListener('click', () => {
            this.resetGame();
        });

        // Difficulty selector
        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.currentDifficulty = e.target.value;
            this.initializeGame();
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Minesweeper();
});
