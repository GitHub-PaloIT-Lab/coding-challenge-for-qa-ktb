// สัญลักษณ์สำหรับการ์ด (8 คู่)
const symbols = ['🐶', '🐱', '🐼', '🐨', '🦁', '🐷', '🐸', '🐵'];

// ตัวแปรสำหรับเกม
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let isGameStarted = false;
let canFlip = true;

// อ้างอิงองค์ประกอบ HTML
const gameBoard = document.getElementById('gameBoard');
const timerDisplay = document.getElementById('timer');
const movesDisplay = document.getElementById('moves');
const resetBtn = document.getElementById('resetBtn');
const winModal = document.getElementById('winModal');
const finalTime = document.getElementById('finalTime');
const finalMoves = document.getElementById('finalMoves');
const playAgainBtn = document.getElementById('playAgainBtn');

// ฟังก์ชันสร้างการ์ด
function createCards() {
    // สร้างคู่การ์ด (16 ใบ = 8 คู่)
    const cardPairs = [...symbols, ...symbols];
    
    // สุ่มการ์ด
    cards = cardPairs.sort(() => Math.random() - 0.5);
    
    // สร้าง HTML การ์ด
    gameBoard.innerHTML = '';
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.symbol = symbol;
        
        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${symbol}</div>
        `;
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

// ฟังก์ชันเริ่มเกม
function startGame() {
    // รีเซ็ตตัวแปร
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    flippedCards = [];
    isGameStarted = false;
    canFlip = true;
    
    // อัพเดทการแสดงผล
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    
    // หยุดตัวจับเวลา
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // สร้างการ์ดใหม่
    createCards();
    
    // ซ่อน modal
    winModal.classList.remove('show');
}

// ฟังก์ชันเริ่มตัวจับเวลา
function startTimer() {
    if (!isGameStarted) {
        isGameStarted = true;
        timerInterval = setInterval(() => {
            timer++;
            updateTimerDisplay();
        }, 1000);
    }
}

// ฟังก์ชันอัพเดทการแสดงเวลา
function updateTimerDisplay() {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    timerDisplay.textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// ฟังก์ชันพลิกการ์ด
function flipCard() {
    if (!canFlip) return;
    
    const card = this;
    
    // ไม่ให้พลิกการ์ดที่เปิดอยู่แล้ว
    if (card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    // เริ่มตัวจับเวลา
    startTimer();
    
    // พลิกการ์ด
    card.classList.add('flipped');
    flippedCards.push(card);
    
    // ตรวจสอบเมื่อพลิกการ์ด 2 ใบ
    if (flippedCards.length === 2) {
        canFlip = false;
        moves++;
        movesDisplay.textContent = moves;
        
        checkMatch();
    }
}

// ฟังก์ชันตรวจสอบการ์ดที่พลิก
function checkMatch() {
    const [card1, card2] = flippedCards;
    const symbol1 = card1.dataset.symbol;
    const symbol2 = card2.dataset.symbol;
    
    if (symbol1 === symbol2) {
        // ถ้าตรงกัน
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            flippedCards = [];
            matchedPairs++;
            canFlip = true;
            
            // ตรวจสอบชนะ
            if (matchedPairs === symbols.length) {
                endGame();
            }
        }, 500);
    } else {
        // ถ้าไม่ตรงกัน พลิกกลับ
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 1000);
    }
}

// ฟังก์ชันจบเกม
function endGame() {
    clearInterval(timerInterval);
    
    // แสดงผลลัพธ์
    finalTime.textContent = timerDisplay.textContent;
    finalMoves.textContent = moves;
    
    // แสดง modal
    setTimeout(() => {
        winModal.classList.add('show');
    }, 500);
}

// Event listeners
resetBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', startGame);

// เริ่มเกมครั้งแรก
startGame();
