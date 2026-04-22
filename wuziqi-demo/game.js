const BOARD_SIZE = 15;
const CELL_SIZE = 38;
const PADDING = 5;
const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;

let board = [];
let currentPlayer = BLACK;
let gameOver = false;

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const currentPlayerEl = document.getElementById('current-player');
const gameResultEl = document.getElementById('game-result');
const resetBtn = document.getElementById('reset-btn');

function initBoard() {
    board = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = EMPTY;
        }
    }
    currentPlayer = BLACK;
    gameOver = false;
    gameResultEl.textContent = '';
    updateCurrentPlayer();
}

function drawBoard() {
    ctx.fillStyle = '#deb887';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 1;

    for (let i = 0; i < BOARD_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(PADDING + CELL_SIZE * i, PADDING);
        ctx.lineTo(PADDING + CELL_SIZE * i, PADDING + CELL_SIZE * (BOARD_SIZE - 1));
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(PADDING, PADDING + CELL_SIZE * i);
        ctx.lineTo(PADDING + CELL_SIZE * (BOARD_SIZE - 1), PADDING + CELL_SIZE * i);
        ctx.stroke();
    }

    drawStarPoints();
}

function drawStarPoints() {
    const points = [
        [3, 3], [3, 11], [7, 7], [11, 3], [11, 11]
    ];

    ctx.fillStyle = '#8b4513';
    points.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(PADDING + CELL_SIZE * x, PADDING + CELL_SIZE * y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
}

function drawPiece(row, col, color) {
    const x = PADDING + CELL_SIZE * col;
    const y = PADDING + CELL_SIZE * row;

    ctx.beginPath();
    ctx.arc(x, y, CELL_SIZE / 2 - 2, 0, 2 * Math.PI);

    const gradient = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, CELL_SIZE / 2 - 2);
    if (color === BLACK) {
        gradient.addColorStop(0, '#666');
        gradient.addColorStop(1, '#000');
    } else {
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(1, '#ddd');
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = color === BLACK ? '#000' : '#bbb';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function renderPieces() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== EMPTY) {
                drawPiece(i, j, board[i][j]);
            }
        }
    }
}

function checkWin(row, col, color) {
    const directions = [
        [0, 1],   // 水平
        [1, 0],   // 垂直
        [1, 1],   // 主对角线
        [1, -1]   // 副对角线
    ];

    for (const [dx, dy] of directions) {
        let count = 1;

        for (let i = 1; i < 5; i++) {
            const newRow = row + dx * i;
            const newCol = col + dy * i;
            if (newRow >= 0 && newRow < BOARD_SIZE &&
                newCol >= 0 && newCol < BOARD_SIZE &&
                board[newRow][newCol] === color) {
                count++;
            } else {
                break;
            }
        }

        for (let i = 1; i < 5; i++) {
            const newRow = row - dx * i;
            const newCol = col - dy * i;
            if (newRow >= 0 && newRow < BOARD_SIZE &&
                newCol >= 0 && newCol < BOARD_SIZE &&
                board[newRow][newCol] === color) {
                count++;
            } else {
                break;
            }
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}

function checkDraw() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === EMPTY) {
                return false;
            }
        }
    }
    return true;
}

function updateCurrentPlayer() {
    currentPlayerEl.textContent = `当前玩家：${currentPlayer === BLACK ? '黑棋' : '白棋'}`;
}

function handleClick(e) {
    if (gameOver) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const col = Math.round((x - PADDING) / CELL_SIZE);
    const row = Math.round((y - PADDING) / CELL_SIZE);

    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
        return;
    }

    if (board[row][col] !== EMPTY) {
        return;
    }

    board[row][col] = currentPlayer;
    drawPiece(row, col, currentPlayer);

    if (checkWin(row, col, currentPlayer)) {
        gameOver = true;
        gameResultEl.textContent = `${currentPlayer === BLACK ? '黑棋' : '白棋'}获胜！`;
        return;
    }

    if (checkDraw()) {
        gameOver = true;
        gameResultEl.textContent = '平局！';
        return;
    }

    currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
    updateCurrentPlayer();
}

function resetGame() {
    initBoard();
    drawBoard();
    renderPieces();
}

canvas.addEventListener('click', handleClick);
resetBtn.addEventListener('click', resetGame);

initBoard();
drawBoard();
