const gameState = {
    phase: "TOSS",
    playerRole: "BAT",
    playerScore: 0,
    cpuScore: 0,
    target: null,
    lastMilestone: 0,
    isAnimating: false
};

function resetGameState() {
    gameState.phase = "TOSS";
    gameState.playerRole = "BAT";
    gameState.playerScore = 0;
    gameState.cpuScore = 0;
    gameState.target = null;
    gameState.lastMilestone = 0;
    gameState.isAnimating = false;
}