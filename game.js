// Global variables for canvas and rendering
let canvas, ctx;
let canvasWidth = 800;
let canvasHeight = 600;
let isInitialized = false;

// Game state constants
const STATES = {
    MENU: 'menu',
    PLAYING: 'playing',
    GAME_OVER: 'gameOver'
};

// Game state management
let gameState = STATES.MENU;
let lastFrameTime = 0;
let deltaTime = 0;
let frameCount = 0;
let fps = 0;
let fpsUpdateTime = 0;

// Canvas initialization function
function initializeCanvas() {
    try {
        // Get canvas element from DOM
        canvas = document.getElementById('gameCanvas');
        
        // Check if canvas is supported
        if (!canvas || !canvas.getContext) {
            throw new Error('Canvas not supported in this browser');
        }
        
        // Get 2D rendering context
        ctx = canvas.getContext('2d');
        
        // Check if 2D context is available
        if (!ctx) {
            throw new Error('2D context not available');
        }
        
        // Set canvas dimensions with proper scaling for different screen sizes
        setupCanvasScaling();
        
        // Initialize is successful
        isInitialized = true;
        
        console.log('Canvas initialized successfully');
        console.log(`Canvas dimensions: ${canvasWidth}x${canvasHeight}`);
        console.log('2D context acquired');
        
        // Start the game loop
        startGameLoop();
        
    } catch (error) {
        console.error('Canvas initialization failed:', error);
        
        // Show error on screen if possible
        if (canvas && ctx) {
            ctx.fillStyle = '#ff0000';
            ctx.font = '20px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Canvas Error: ' + error.message, canvasWidth / 2, canvasHeight / 2);
        }
    }
}

// Setup canvas scaling for responsive design
function setupCanvasScaling() {
    const dpr = window.devicePixelRatio || 1;
    const aspect = canvasWidth / canvasHeight; // design aspect
    const container = canvas.parentElement || document.body;
    let displayWidth = container.clientWidth;
    let displayHeight = Math.floor(displayWidth / aspect);
    
    if (displayHeight > container.clientHeight && container.clientHeight > 0) {
        displayHeight = container.clientHeight;
        displayWidth = Math.floor(displayHeight * aspect);
    }
    
    canvas.style.width = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';
    canvas.width = Math.floor(displayWidth * dpr);
    canvas.height = Math.floor(displayHeight * dpr);
    
    // Set the transform to match DPI
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    
    console.log(`Canvas scaled to ${displayWidth}x${displayHeight} (CSS), ${canvas.width}x${canvas.height} (internal), DPI: ${dpr}x`);
}

// Game loop using requestAnimationFrame
function startGameLoop() {
    console.log('Starting game loop...');
    
    let first = true;
    function gameLoop(currentTime) {
        if (first) {
            lastFrameTime = currentTime;
            fpsUpdateTime = currentTime;
            first = false;
        }
        
        // Calculate delta time
        deltaTime = (currentTime - lastFrameTime) / 1000; // Convert to seconds
        lastFrameTime = currentTime;
        
        // Limit delta time to prevent large jumps
        deltaTime = Math.min(deltaTime, 0.1);
        
        // Update FPS counter
        frameCount++;
        if (currentTime - fpsUpdateTime > 1000) {
            fps = Math.round(frameCount * 1000 / (currentTime - fpsUpdateTime));
            frameCount = 0;
            fpsUpdateTime = currentTime;
        }
        
        // Update game state
        update(deltaTime);
        
        // Render the game
        render();
        
        // Request next frame
        requestAnimationFrame(gameLoop);
    }
    
    // Start the loop
    requestAnimationFrame(gameLoop);
}

// Update game logic based on current state
function update(deltaTime) {
    switch (gameState) {
        case STATES.MENU:
            updateMenu(deltaTime);
            break;
        case STATES.PLAYING:
            updatePlaying(deltaTime);
            break;
        case STATES.GAME_OVER:
            updateGameOver(deltaTime);
            break;
    }
}

// Update logic for menu state
function updateMenu(deltaTime) {
    // Menu state logic - to be implemented in future phases
    // Currently just waiting for user input to start game
}

// Update logic for playing state
function updatePlaying(deltaTime) {
    // Playing state logic - to be implemented in future phases
    // Will handle player movement, collision detection, scoring, etc.
}

// Update logic for game over state
function updateGameOver(deltaTime) {
    // Game over state logic - to be implemented in future phases
    // Currently just waiting for user input to restart
}

// Game renderer class for managing canvas drawing
class GameRenderer {
    constructor() {
        this.debugMode = true;
        this.bgGradient = null;
    }
    
    // Main render method
    render() {
        // Clear canvas
        this.clearCanvas();
        
        // Draw background
        this.drawBackground();
        
        // Draw based on current game state
        switch (gameState) {
            case STATES.MENU:
                this.drawMenu();
                break;
            case STATES.PLAYING:
                this.drawGame();
                break;
            case STATES.GAME_OVER:
                this.drawGameOver();
                break;
        }
        
        // Draw debug information if enabled
        if (this.debugMode) {
            this.drawDebugInfo();
        }
    }
    
    // Clear the canvas
    clearCanvas() {
        ctx.save();
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.restore();
    }
    
    // Draw background
    drawBackground() {
        ctx.save();
        
        // Draw sky gradient
        if (!this.bgGradient) {
            this.bgGradient = ctx.createLinearGradient(0, 0, 0, canvasHeight);
            this.bgGradient.addColorStop(0, '#87ceeb');
            this.bgGradient.addColorStop(0.5, '#98d8e8');
            this.bgGradient.addColorStop(1, '#b0e0e6');
        }
        ctx.fillStyle = this.bgGradient;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        
        // Draw ground placeholder
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(0, canvasHeight - 100, canvasWidth, 100);
        
        // Draw grass placeholder
        ctx.fillStyle = '#228b22';
        ctx.fillRect(0, canvasHeight - 100, canvasWidth, 10);
        
        ctx.restore();
    }
    
    // Draw menu state
    drawMenu() {
        ctx.save();
        
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.font = '32px Arial';
        ctx.textAlign = 'center';
        
        const title = 'Dino Flyer';
        ctx.strokeText(title, canvasWidth / 2, canvasHeight / 2 - 50);
        ctx.fillText(title, canvasWidth / 2, canvasHeight / 2 - 50);
        
        ctx.font = '18px Arial';
        const instruction = 'Click to Start';
        ctx.strokeText(instruction, canvasWidth / 2, canvasHeight / 2 + 20);
        ctx.fillText(instruction, canvasWidth / 2, canvasHeight / 2 + 20);
        
        ctx.restore();
    }
    
    // Draw game state (placeholder for actual game elements)
    drawGame() {
        ctx.save();
        
        // Placeholder for player (will be implemented in future phases)
        ctx.fillStyle = '#228b22';
        ctx.fillRect(150, 300, 60, 60);
        
        // Placeholder for game info
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.font = '24px Arial';
        ctx.textAlign = 'left';
        
        ctx.strokeText('Score: 0', 20, 40);
        ctx.fillText('Score: 0', 20, 40);
        
        ctx.restore();
    }
    
    // Draw game over state
    drawGameOver() {
        ctx.save();
        
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.font = '32px Arial';
        ctx.textAlign = 'center';
        
        const gameOverText = 'Game Over';
        ctx.strokeText(gameOverText, canvasWidth / 2, canvasHeight / 2 - 30);
        ctx.fillText(gameOverText, canvasWidth / 2, canvasHeight / 2 - 30);
        
        ctx.font = '18px Arial';
        const restartText = 'Click to Return to Menu';
        ctx.strokeText(restartText, canvasWidth / 2, canvasHeight / 2 + 20);
        ctx.fillText(restartText, canvasWidth / 2, canvasHeight / 2 + 20);
        
        ctx.restore();
    }
    
    // Draw debug information
    drawDebugInfo() {
        ctx.save();
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(10, 10, 200, 80);
        
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        
        ctx.fillText(`State: ${gameState}`, 15, 25);
        ctx.fillText(`FPS: ${fps}`, 15, 40);
        ctx.fillText(`Delta Time: ${deltaTime.toFixed(3)}s`, 15, 55);
        ctx.fillText(`Canvas: ${canvasWidth}x${canvasHeight}`, 15, 70);
        
        ctx.restore();
    }
}

// Create renderer instance
const renderer = new GameRenderer();

// Main render function
function render() {
    renderer.render();
}

// State transition methods
function startGame() {
    gameState = STATES.PLAYING;
    console.log('Game started');
}

function gameOver() {
    gameState = STATES.GAME_OVER;
    console.log('Game over');
}

function returnToMenu() {
    gameState = STATES.MENU;
    console.log('Returned to menu');
}

// Input handling for state transitions
function handleInput() {
    switch (gameState) {
        case STATES.MENU:
            startGame();
            break;
        case STATES.PLAYING:
            // Will handle player input in future phases
            break;
        case STATES.GAME_OVER:
            returnToMenu();
            break;
    }
}

// Setup event listeners
function setupEventListeners() {
    if (!canvas) return;
    
    // Mouse click
    canvas.addEventListener('click', () => handleInput());
    
    // Touch input
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        handleInput();
    }, { passive: false });
    
    // Keyboard input
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            handleInput();
        }
    });
    
    // Window resize for responsive scaling
    window.addEventListener('resize', () => {
        if (isInitialized) {
            setupCanvasScaling();
            // Invalidate cached gradient on resize
            if (renderer && renderer.bgGradient) {
                renderer.bgGradient = null;
            }
            console.log('Canvas resized for responsive scaling');
        }
    });
}

// Window load event listener
window.addEventListener('load', () => {
    console.log('DOM loaded, initializing canvas...');
    initializeCanvas();
    setupEventListeners();
});