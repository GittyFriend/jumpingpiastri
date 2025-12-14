// Add this code inside <script> tags, usually at the end of the <body> section.

const jon = document.getElementById('jon');
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const overlay = document.getElementById('overlay');

// --- Game Variables ---
let jonY = 285; // Initial Y position (matches CSS)
let velocityY = 0;
const GRAVITY = 0.5;
const JUMP_POWER = -10;
let score = 0;
let gameState = 'START';
let pipeSpeed = 3;
let pipeInterval = 1500; // Milliseconds between pipes

// --- 1. Physics Update Loop ---
function updatePhysics() {
    if (gameState !== 'PLAYING') return;

    // Apply Gravity and Velocity
    velocityY += GRAVITY;
    jonY += velocityY;

    // Boundary Check (Game Over if Jon hits the ground or ceiling)
    const jonHeight = 30;
    const gameHeight = 600;

    if (jonY + jonHeight >= gameHeight - 30 || jonY <= 0) { // 30 is ground height
        endGame();
        return;
    }

    // Apply new position to the HTML element
    jon.style.top = jonY + 'px';
}

// --- 2. Input Handling ---
function jump() {
    if (gameState === 'START') {
        gameState = 'PLAYING';
        overlay.style.display = 'none'; // Hide start message
        startPipeGeneration();
    }
    
    if (gameState === 'PLAYING') {
        velocityY = JUMP_POWER;
    }
}

// Event Listeners for Spacebar and Click
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        jump();
    }
});
gameContainer.addEventListener('click', jump);


// --- 3. Collision and Scoring (Conceptual) ---
// Note: Real collision is complex, this is where you'd use bounding box math.
function checkCollisionsAndScore() {
    if (gameState !== 'PLAYING') return;
    
    document.querySelectorAll('.pipe').forEach(pipe => {
        // ... (Code to check if Jon's bounding box overlaps with pipe's bounding box)
        
        // ... (Code to check if Jon has safely passed the pipe to increment score)
    });
}


// --- 4. Pipe Generation (Conceptual) ---
function createPipe() {
    if (gameState !== 'PLAYING') return;

    // 1. Calculate random gap position
    const minHeight = 100;
    const maxHeight = 400;
    const gapHeight = 120;
    const topPipeHeight = Math.random() * (maxHeight - minHeight) + minHeight;

    // 2. Create Top Pipe HTML Element
    const topPipe = document.createElement('div');
    topPipe.className = 'pipe top';
    topPipe.style.height = topPipeHeight + 'px';
    topPipe.style.top = '0px';

    // 3. Create Bottom Pipe HTML Element
    const bottomPipe = document.createElement('div');
    bottomPipe.className = 'pipe bottom';
    bottomPipe.style.height = (600 - 30 - topPipeHeight - gapHeight) + 'px'; // 600 is game height, 30 is ground
    bottomPipe.style.top = (topPipeHeight + gapHeight) + 'px';
    
    // Set both pipes to start off-screen
    topPipe.style.right = '0px';
    bottomPipe.style.right = '0px';

    gameContainer.appendChild(topPipe);
    gameContainer.appendChild(bottomPipe);

    // ... (Code to move these pipes and remove them when they go off-screen)
}

// Start the continuous game loop
let gameLoopInterval = setInterval(updatePhysics, 1000 / 60); // 60 FPS
let pipeGenerationTimer;

function startPipeGeneration() {
    pipeGenerationTimer = setInterval(createPipe, pipeInterval);
}

function endGame() {
    gameState = 'GAME_OVER';
    clearInterval(pipeGenerationTimer);
    overlay.innerText = `Game Over! Score: ${score}\n(Refresh to restart)`;
    overlay.style.display = 'block';
}