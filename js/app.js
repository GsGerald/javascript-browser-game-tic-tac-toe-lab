/*-------------------------------- Constants --------------------------------*/
const board = ['', '', '', '', '', '', '', '', ''];
    const winningCombos = [
        [0, 1, 2], 
        [3, 4, 5], 
        [6, 7, 8], 
        [0, 3, 6], 
        [1, 4, 7], 
        [2, 5, 8], 
        [0, 4, 8], 
        [2, 4, 6], 
    ];


/*---------------------------- Variables (state) ----------------------------*/
    let playerX = "X";
    let playerO = "O";
    let currentPlayer = playerX; 
    let gameActive = true; 


/*------------------------ Cached Element References ------------------------*/
    const squares = document.querySelectorAll('.sqr');
    const messageElement = document.getElementById('message');
    const resetButton = document.getElementById('reset');
/*-------------------------------- Functions --------------------------------*/
    function init() {
        currentPlayer = playerX;
        gameActive = true;
        
        for (let i = 0; i < board.length; i++) {
            board[i] = '';
        }
        render();
    }

    
    function render() {
        
        squares.forEach((square, index) => {
            square.textContent = board[index];
            
                        if (board[index] !== '') {
                square.classList.add('occupied');
            } else {
                square.classList.remove('occupied');
            }
        });

        if (gameActive) {
            messageElement.textContent = `Player ${currentPlayer}'s Turn`;
            messageElement.className = '';
        }
    }
    

    function handleClick(event) {
        const squareIndex = parseInt(event.target.id);

        if (board[squareIndex] !== '' || !gameActive) {
            return;
        }

        board[squareIndex] = currentPlayer;

        if (checkForWin()) {
            gameActive = false;
            messageElement.textContent = `Player ${currentPlayer} Wins!`;
            messageElement.className = 'winner';
        } else if (checkForTie()) {
            gameActive = false;
            messageElement.textContent
        }
    }
/*----------------------------- Event Listeners -----------------------------*/
squares.forEach(cell => {
            cell.addEventListener('click', handleClick);
        });

        resetButton.addEventListener('click', resetGame);

        initGame();
    
