/**
 * Minesweeper Game Test Suite
 * Comprehensive testing for all game functionality
 * Run this file in the browser console or Node.js environment
 */

class MinesweeperTests {
    constructor() {
        this.testsPassed = 0;
        this.testsFailed = 0;
        this.testResults = [];
    }

    /**
     * Run all tests and display results
     */
    runAllTests() {
        console.log('🧪 Starting Minesweeper Test Suite...\n');
        
        // Test game initialization
        this.testGameInitialization();
        this.testDifficultyLevels();
        this.testBoardCreation();
        this.testMinePlacement();
        this.testNeighborCalculation();
        this.testCellRevelation();
        this.testFlagSystem();
        this.testWinConditions();
        this.testLoseConditions();
        this.testEdgeCases();
        this.testTimerFunctionality();
        
        this.displayResults();
    }

    /**
     * Test game initialization and constructor
     */
    testGameInitialization() {
        console.log('📋 Testing Game Initialization...');
        
        try {
            const game = new Minesweeper();
            
            // Test default difficulty
            this.assert(game.currentDifficulty === 'beginner', 'Default difficulty should be beginner');
            
            // Test difficulty configurations
            this.assert(game.difficulties.beginner.rows === 9, 'Beginner should have 9 rows');
            this.assert(game.difficulties.beginner.cols === 9, 'Beginner should have 9 columns');
            this.assert(game.difficulties.beginner.mines === 10, 'Beginner should have 10 mines');
            
            // Test initial game state
            this.assert(game.gameStarted === false, 'Game should not start initially');
            this.assert(game.gameOver === false, 'Game should not be over initially');
            this.assert(game.timer === 0, 'Timer should start at 0');
            this.assert(game.remainingMines === 10, 'Remaining mines should match difficulty');
            
            console.log('✅ Game initialization tests passed\n');
        } catch (error) {
            this.handleTestError('Game Initialization', error);
        }
    }

    /**
     * Test difficulty level switching
     */
    testDifficultyLevels() {
        console.log('📊 Testing Difficulty Levels...');
        
        try {
            const game = new Minesweeper();
            
            // Test intermediate difficulty
            game.currentDifficulty = 'intermediate';
            game.initializeGame();
            this.assert(game.rows === 16, 'Intermediate should have 16 rows');
            this.assert(game.cols === 16, 'Intermediate should have 16 columns');
            this.assert(game.totalMines === 40, 'Intermediate should have 40 mines');
            
            // Test expert difficulty
            game.currentDifficulty = 'expert';
            game.initializeGame();
            this.assert(game.rows === 16, 'Expert should have 16 rows');
            this.assert(game.cols === 30, 'Expert should have 30 columns');
            this.assert(game.totalMines === 99, 'Expert should have 99 mines');
            
            console.log('✅ Difficulty level tests passed\n');
        } catch (error) {
            this.handleTestError('Difficulty Levels', error);
        }
    }

    /**
     * Test board creation and structure
     */
    testBoardCreation() {
        console.log('🏗️ Testing Board Creation...');
        
        try {
            const game = new Minesweeper();
            
            // Test board dimensions
            this.assert(game.gameBoard.length === 9, 'Board should have 9 rows');
            this.assert(game.gameBoard[0].length === 9, 'Board should have 9 columns');
            
            // Test cell structure
            const cell = game.gameBoard[0][0];
            this.assert(cell.hasOwnProperty('element'), 'Cell should have DOM element');
            this.assert(cell.hasOwnProperty('isMine'), 'Cell should have isMine property');
            this.assert(cell.hasOwnProperty('neighborMines'), 'Cell should have neighborMines property');
            this.assert(cell.hasOwnProperty('isRevealed'), 'Cell should have isRevealed property');
            this.assert(cell.hasOwnProperty('isFlagged'), 'Cell should have isFlagged property');
            
            // Test initial cell state
            this.assert(cell.isMine === false, 'Initial cell should not be a mine');
            this.assert(cell.isRevealed === false, 'Initial cell should not be revealed');
            this.assert(cell.isFlagged === false, 'Initial cell should not be flagged');
            this.assert(cell.neighborMines === 0, 'Initial neighborMines should be 0');
            
            console.log('✅ Board creation tests passed\n');
        } catch (error) {
            this.handleTestError('Board Creation', error);
        }
    }

    /**
     * Test mine placement logic
     */
    testMinePlacement() {
        console.log('💣 Testing Mine Placement...');
        
        try {
            const game = new Minesweeper();
            
            // Test that first click is safe
            game.placeMines(0, 0);
            this.assert(game.gameBoard[0][0].isMine === false, 'First clicked cell should not be a mine');
            
            // Test mine count
            let mineCount = 0;
            for (let row = 0; row < game.rows; row++) {
                for (let col = 0; col < game.cols; col++) {
                    if (game.gameBoard[row][col].isMine) {
                        mineCount++;
                    }
                }
            }
            this.assert(mineCount === 10, 'Should place exactly 10 mines');
            
            // Test mine positions set
            this.assert(game.minePositions.size === 10, 'minePositions set should contain 10 positions');
            
            console.log('✅ Mine placement tests passed\n');
        } catch (error) {
            this.handleTestError('Mine Placement', error);
        }
    }

    /**
     * Test neighbor mine calculation
     */
    testNeighborCalculation() {
        console.log('🔢 Testing Neighbor Calculation...');
        
        try {
            const game = new Minesweeper();
            
            // Place mines in known positions for testing
            game.gameBoard[0][0].isMine = true;
            game.gameBoard[0][1].isMine = true;
            game.gameBoard[1][0].isMine = true;
            game.minePositions.add('0,0');
            game.minePositions.add('0,1');
            game.minePositions.add('1,0');
            
            game.calculateNeighborMines();
            
            // Test corner cell (should have 2 neighbors)
            this.assert(game.gameBoard[1][1].neighborMines === 3, 'Corner cell should have 3 mine neighbors');
            
            // Test edge cell (should have 1 neighbor)
            this.assert(game.gameBoard[0][2].neighborMines === 2, 'Edge cell should have 2 mine neighbors');
            
            // Test center cell (should have 0 neighbors)
            this.assert(game.gameBoard[2][2].neighborMines === 0, 'Center cell should have 0 mine neighbors');
            
            console.log('✅ Neighbor calculation tests passed\n');
        } catch (error) {
            this.handleTestError('Neighbor Calculation', error);
        }
    }

    /**
     * Test cell revelation logic
     */
    testCellRevelation() {
        console.log('👁️ Testing Cell Revelation...');
        
        try {
            const game = new Minesweeper();
            
            // Set up a test scenario
            game.gameBoard[0][0].isMine = false;
            game.gameBoard[0][0].neighborMines = 0;
            game.gameBoard[0][1].isMine = false;
            game.gameBoard[0][1].neighborMines = 1;
            
            // Test revealing a cell with neighbors
            game.revealCell(0, 1);
            this.assert(game.gameBoard[0][1].isRevealed === true, 'Cell should be revealed');
            this.assert(game.revealedCells.has('0,1'), 'Cell should be in revealedCells set');
            
            // Test revealing a cell with no neighbors (should reveal neighbors)
            game.revealCell(0, 0);
            this.assert(game.gameBoard[0][0].isRevealed === true, 'Empty cell should be revealed');
            this.assert(game.gameBoard[0][1].isRevealed === true, 'Neighbor should be auto-revealed');
            
            console.log('✅ Cell revelation tests passed\n');
        } catch (error) {
            this.handleTestError('Cell Revelation', error);
        }
    }

    /**
     * Test flag system functionality
     */
    testFlagSystem() {
        console.log('🚩 Testing Flag System...');
        
        try {
            const game = new Minesweeper();
            
            // Test flagging a cell
            game.handleRightClick(0, 0);
            this.assert(game.gameBoard[0][0].isFlagged === true, 'Cell should be flagged');
            this.assert(game.flaggedCells.has('0,0'), 'Cell should be in flaggedCells set');
            this.assert(game.remainingMines === 9, 'Remaining mines should decrease');
            
            // Test unflagging a cell
            game.handleRightClick(0, 0);
            this.assert(game.gameBoard[0][0].isFlagged === false, 'Cell should be unflagged');
            this.assert(!game.flaggedCells.has('0,0'), 'Cell should not be in flaggedCells set');
            this.assert(game.remainingMines === 10, 'Remaining mines should increase');
            
            // Test that flagged cells can't be revealed
            game.gameBoard[0][0].isFlagged = true;
            game.handleCellClick(0, 0);
            this.assert(game.gameBoard[0][0].isRevealed === false, 'Flagged cell should not be revealed');
            
            console.log('✅ Flag system tests passed\n');
        } catch (error) {
            this.handleTestError('Flag System', error);
        }
    }

    /**
     * Test win conditions
     */
    testWinConditions() {
        console.log('🏆 Testing Win Conditions...');
        
        try {
            const game = new Minesweeper();
            
            // Set up a winning scenario
            game.rows = 3;
            game.cols = 3;
            game.totalMines = 1;
            game.gameBoard = [];
            
            // Create a 3x3 board with 1 mine
            for (let row = 0; row < 3; row++) {
                game.gameBoard[row] = [];
                for (let col = 0; col < 3; col++) {
                    game.gameBoard[row][col] = {
                        element: document.createElement('div'),
                        isMine: false,
                        neighborMines: 0,
                        isRevealed: false,
                        isFlagged: false
                    };
                }
            }
            
            // Place 1 mine
            game.gameBoard[0][0].isMine = true;
            game.minePositions.add('0,0');
            
            // Reveal all non-mine cells (8 cells)
            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 3; col++) {
                    if (!game.gameBoard[row][col].isMine) {
                        game.revealedCells.add(`${row},${col}`);
                    }
                }
            }
            
            this.assert(game.checkWin() === true, 'Game should detect win condition');
            
            console.log('✅ Win condition tests passed\n');
        } catch (error) {
            this.handleTestError('Win Conditions', error);
        }
    }

    /**
     * Test lose conditions
     */
    testLoseConditions() {
        console.log('💥 Testing Lose Conditions...');
        
        try {
            const game = new Minesweeper();
            
            // Set up a losing scenario
            game.gameBoard[0][0].isMine = true;
            game.minePositions.add('0,0');
            
            // Click on a mine
            game.handleCellClick(0, 0);
            
            this.assert(game.gameOver === true, 'Game should be over after hitting mine');
            this.assert(game.gameBoard[0][0].element.classList.contains('mine'), 'Mine should be revealed');
            
            console.log('✅ Lose condition tests passed\n');
        } catch (error) {
            this.handleTestError('Lose Conditions', error);
        }
    }

    /**
     * Test edge cases and error handling
     */
    testEdgeCases() {
        console.log('⚠️ Testing Edge Cases...');
        
        try {
            const game = new Minesweeper();
            
            // Test clicking on already revealed cell
            game.gameBoard[0][0].isRevealed = true;
            const initialRevealedCount = game.revealedCells.size;
            game.handleCellClick(0, 0);
            this.assert(game.revealedCells.size === initialRevealedCount, 'Should not reveal already revealed cell');
            
            // Test flagging revealed cell
            game.gameBoard[0][0].isRevealed = true;
            game.handleRightClick(0, 0);
            this.assert(game.gameBoard[0][0].isFlagged === false, 'Should not flag revealed cell');
            
            // Test game over state
            game.gameOver = true;
            game.handleCellClick(1, 1);
            this.assert(game.gameBoard[1][1].isRevealed === false, 'Should not reveal cells after game over');
            
            console.log('✅ Edge case tests passed\n');
        } catch (error) {
            this.handleTestError('Edge Cases', error);
        }
    }

    /**
     * Test timer functionality
     */
    testTimerFunctionality() {
        console.log('⏱️ Testing Timer Functionality...');
        
        try {
            const game = new Minesweeper();
            
            // Test initial timer state
            this.assert(game.timer === 0, 'Timer should start at 0');
            this.assert(game.timerInterval === null, 'Timer interval should be null initially');
            
            // Test timer start
            game.startTimer();
            this.assert(game.timerInterval !== null, 'Timer interval should be set after starting');
            
            // Test timer stop
            game.endGame(false);
            this.assert(game.timerInterval === null, 'Timer interval should be null after game over');
            
            console.log('✅ Timer functionality tests passed\n');
        } catch (error) {
            this.handleTestError('Timer Functionality', error);
        }
    }

    /**
     * Assertion helper function
     */
    assert(condition, message) {
        if (condition) {
            this.testsPassed++;
            this.testResults.push({ test: message, status: 'PASS' });
        } else {
            this.testsFailed++;
            this.testResults.push({ test: message, status: 'FAIL' });
            console.error(`❌ FAIL: ${message}`);
        }
    }

    /**
     * Handle test errors gracefully
     */
    handleTestError(testName, error) {
        this.testsFailed++;
        this.testResults.push({ test: testName, status: 'ERROR' });
        console.error(`💥 ERROR in ${testName}:`, error.message);
    }

    /**
     * Display test results summary
     */
    displayResults() {
        console.log('\n📊 TEST RESULTS SUMMARY');
        console.log('========================');
        console.log(`✅ Tests Passed: ${this.testsPassed}`);
        console.log(`❌ Tests Failed: ${this.testsFailed}`);
        console.log(`📋 Total Tests: ${this.testsPassed + this.testsFailed}`);
        
        const successRate = ((this.testsPassed / (this.testsPassed + this.testsFailed)) * 100).toFixed(1);
        console.log(`📈 Success Rate: ${successRate}%`);
        
        if (this.testsFailed === 0) {
            console.log('\n🎉 All tests passed! The Minesweeper game is working correctly.');
        } else {
            console.log('\n⚠️ Some tests failed. Please check the implementation.');
        }
        
        console.log('\n📋 Detailed Results:');
        this.testResults.forEach(result => {
            const icon = result.status === 'PASS' ? '✅' : result.status === 'FAIL' ? '❌' : '💥';
            console.log(`${icon} ${result.test}: ${result.status}`);
        });
    }
}

// Export for Node.js or run in browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MinesweeperTests;
} else {
    // Browser environment - add to global scope
    window.MinesweeperTests = MinesweeperTests;
    
    // Auto-run tests if Minesweeper class is available
    if (typeof Minesweeper !== 'undefined') {
        console.log('🚀 Minesweeper class detected. Running tests...');
        const testSuite = new MinesweeperTests();
        testSuite.runAllTests();
    } else {
        console.log('📝 Minesweeper class not found. Load the game first, then run:');
        console.log('const testSuite = new MinesweeperTests();');
        console.log('testSuite.runAllTests();');
    }
}
