// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Constants
const GRID_SIZE = 20; // กริด 20x20
const CELL_SIZE = canvas.width / GRID_SIZE; // ขนาดแต่ละช่อง
const GAME_SPEED = 100; // ความเร็วเกม (มิลลิวินาที)

// Game State
let snake = [];
let food = {};
let direction = { x: 1, y: 0 }; // ทิศทางเริ่มต้น: ขวา
let nextDirection = { x: 1, y: 0 };
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameLoop = null;
let isGameRunning = false;
let isPaused = false;

// UI Elements
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('highScore');
const lengthDisplay = document.getElementById('length');
const gameStatus = document.getElementById('gameStatus');
const statusTitle = document.getElementById('statusTitle');
const statusMessage = document.getElementById('statusMessage');

// Mobile Controls
const btnUp = document.getElementById('btnUp');
const btnDown = document.getElementById('btnDown');
const btnLeft = document.getElementById('btnLeft');
const btnRight = document.getElementById('btnRight');
const btnPause = document.getElementById('btnPause');

// Initialize Game
function initGame() {
    // สร้างงู (เริ่มที่ตรงกลาง ยาว 3 ช่อง)
    const startX = Math.floor(GRID_SIZE / 2);
    const startY = Math.floor(GRID_SIZE / 2);
    
    snake = [
        { x: startX, y: startY },
        { x: startX - 1, y: startY },
        { x: startX - 2, y: startY }
    ];
    
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    isPaused = false;
    
    // สุ่มตำแหน่งอาหาร
    spawnFood();
    
    // อัพเดท UI
    updateUI();
    highScoreDisplay.textContent = highScore;
}

// สุ่มตำแหน่งอาหาร
function spawnFood() {
    let validPosition = false;
    
    while (!validPosition) {
        food = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
        
        // ตรวจสอบว่าอาหารไม่อยู่บนตัวงู
        validPosition = !snake.some(segment => 
            segment.x === food.x && segment.y === food.y
        );
    }
}

// Start Game
function startGame() {
    if (isGameRunning) return;
    
    initGame();
    isGameRunning = true;
    hideGameStatus();
    
    gameLoop = setInterval(update, GAME_SPEED);
    console.log('🎮 เกมเริ่มแล้ว! ควบคุมงูด้วยปุ่มลูกศร');
}

// Update Game
function update() {
    if (isPaused) return;
    
    // อัพเดททิศทาง
    direction = { ...nextDirection };
    
    // คำนวณตำแหน่งหัวงูใหม่
    const head = { ...snake[0] };
    head.x += direction.x;
    head.y += direction.y;
    
    // ตรวจสอบการชนขอบ
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        gameOver('งูชนขอบกริด! 💥');
        return;
    }
    
    // ตรวจสอบการชนตัวเอง
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver('งูกัดตัวเอง! 🐍');
        return;
    }
    
    // เพิ่มหัวงูใหม่
    snake.unshift(head);
    
    // ตรวจสอบว่ากินอาหารหรือไม่
    if (head.x === food.x && head.y === food.y) {
        // เพิ่มคะแนน
        score += 10;
        console.log(`🍎 กินอาหาร! คะแนน: ${score}`);
        
        // สุ่มอาหารชิ้นใหม่
        spawnFood();
        
        // อัพเดท UI
        updateUI();
    } else {
        // ถ้าไม่กินอาหาร ตัดหางออก
        snake.pop();
    }
    
    // วาดเกม
    draw();
}

// Draw Game
function draw() {
    // ล้างหน้าจอ
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // วาดกริด (เส้นบาง ๆ)
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
    }
    
    // วาดอาหาร
    ctx.fillStyle = '#ff4444';
    ctx.beginPath();
    ctx.arc(
        food.x * CELL_SIZE + CELL_SIZE / 2,
        food.y * CELL_SIZE + CELL_SIZE / 2,
        CELL_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // วาดงู
    snake.forEach((segment, index) => {
        if (index === 0) {
            // หัวงู
            ctx.fillStyle = '#4ade80';
        } else {
            // ตัวงู
            ctx.fillStyle = '#22c55e';
        }
        
        ctx.fillRect(
            segment.x * CELL_SIZE + 1,
            segment.y * CELL_SIZE + 1,
            CELL_SIZE - 2,
            CELL_SIZE - 2
        );
        
        // วาดตาให้หัวงู
        if (index === 0) {
            ctx.fillStyle = '#000';
            const eyeSize = 3;
            const eyeOffset = CELL_SIZE / 4;
            
            if (direction.x !== 0) {
                // มองซ้าย-ขวา
                ctx.fillRect(
                    segment.x * CELL_SIZE + (direction.x > 0 ? CELL_SIZE - eyeOffset : eyeOffset - eyeSize),
                    segment.y * CELL_SIZE + eyeOffset - eyeSize / 2,
                    eyeSize,
                    eyeSize
                );
                ctx.fillRect(
                    segment.x * CELL_SIZE + (direction.x > 0 ? CELL_SIZE - eyeOffset : eyeOffset - eyeSize),
                    segment.y * CELL_SIZE + CELL_SIZE - eyeOffset - eyeSize / 2,
                    eyeSize,
                    eyeSize
                );
            } else {
                // มองบน-ล่าง
                ctx.fillRect(
                    segment.x * CELL_SIZE + eyeOffset - eyeSize / 2,
                    segment.y * CELL_SIZE + (direction.y > 0 ? CELL_SIZE - eyeOffset : eyeOffset - eyeSize),
                    eyeSize,
                    eyeSize
                );
                ctx.fillRect(
                    segment.x * CELL_SIZE + CELL_SIZE - eyeOffset - eyeSize / 2,
                    segment.y * CELL_SIZE + (direction.y > 0 ? CELL_SIZE - eyeOffset : eyeOffset - eyeSize),
                    eyeSize,
                    eyeSize
                );
            }
        }
    });
}

// Update UI
function updateUI() {
    scoreDisplay.textContent = score;
    lengthDisplay.textContent = snake.length;
    
    // อัพเดทคะแนนสูงสุด
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreDisplay.textContent = highScore;
    }
}

// Game Over
function gameOver(reason) {
    isGameRunning = false;
    clearInterval(gameLoop);
    
    console.log(`💀 เกมจบ! ${reason}`);
    console.log(`📊 คะแนนของคุณ: ${score}`);
    console.log(`🏆 คะแนนสูงสุด: ${highScore}`);
    
    statusTitle.textContent = '💀 เกมจบ!';
    statusMessage.textContent = `${reason}\nคะแนน: ${score}\nกด SPACE เพื่อเล่นอีกครั้ง`;
    showGameStatus();
}

// Pause Game
function togglePause() {
    if (!isGameRunning) return;
    
    isPaused = !isPaused;
    
    if (isPaused) {
        statusTitle.textContent = '⏸️ หยุดชั่วคราว';
        statusMessage.textContent = 'กด P เพื่อเล่นต่อ\nกด ESC เพื่อออกจากเกม';
        showGameStatus();
        console.log('⏸️ หยุดชั่วคราว');
    } else {
        hideGameStatus();
        console.log('▶️ เล่นต่อ');
    }
}

// Exit Game
function exitGame() {
    if (isGameRunning) {
        isGameRunning = false;
        isPaused = false;
        clearInterval(gameLoop);
        
        statusTitle.textContent = '🚪 ออกจากเกม';
        statusMessage.textContent = `คะแนนของคุณ: ${score}\nกด SPACE เพื่อเริ่มเกมใหม่`;
        showGameStatus();
        console.log('🚪 ออกจากเกม');
    }
}

// Show/Hide Game Status
function showGameStatus() {
    gameStatus.classList.remove('hidden');
}

function hideGameStatus() {
    gameStatus.classList.add('hidden');
}

// Keyboard Controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (!isGameRunning) {
            startGame();
        }
        return;
    }
    
    if (!isGameRunning || isPaused) {
        if (e.code === 'KeyP') {
            togglePause();
        }
        return;
    }
    
    switch (e.key) {
        case 'ArrowUp':
            if (direction.y === 0) {
                nextDirection = { x: 0, y: -1 };
            }
            e.preventDefault();
            break;
        case 'ArrowDown':
            if (direction.y === 0) {
                nextDirection = { x: 0, y: 1 };
            }
            e.preventDefault();
            break;
        case 'ArrowLeft':
            if (direction.x === 0) {
                nextDirection = { x: -1, y: 0 };
            }
            e.preventDefault();
            break;
        case 'ArrowRight':
            if (direction.x === 0) {
                nextDirection = { x: 1, y: 0 };
            }
            e.preventDefault();
            break;
        case 'p':
        case 'P':
            togglePause();
            break;
        case 'Escape':
            exitGame();
            break;
    }
});

// Mobile Controls
btnUp.addEventListener('click', () => {
    if (direction.y === 0) {
        nextDirection = { x: 0, y: -1 };
    }
});

btnDown.addEventListener('click', () => {
    if (direction.y === 0) {
        nextDirection = { x: 0, y: 1 };
    }
});

btnLeft.addEventListener('click', () => {
    if (direction.x === 0) {
        nextDirection = { x: -1, y: 0 };
    }
});

btnRight.addEventListener('click', () => {
    if (direction.x === 0) {
        nextDirection = { x: 1, y: 0 };
    }
});

btnPause.addEventListener('click', togglePause);

// Initialize
initGame();
draw();
highScoreDisplay.textContent = highScore;

console.log('🐍 Snake Game พร้อมเล่นแล้ว!');
console.log('กด SPACE เพื่อเริ่มเกม');
console.log('ใช้ปุ่มลูกศร ↑ ↓ ← → เพื่อควบคุมงู');
console.log('กด P เพื่อหยุดชั่วคราว');
console.log('กด ESC เพื่อออกจากเกม');
