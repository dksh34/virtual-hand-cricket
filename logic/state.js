const gameState = {
  phase: "TOSS_CALL",
  tossCall: null,
  playerRole: "BAT",
  playerScore: 0,
  cpuScore: 0,
  target: null,
  lastMilestone: 0,
  isAnimating: false
};

function resetGameState() {
  gameState.phase = "TOSS_CALL";
  gameState.tossCall = null;
  gameState.playerRole = "BAT";
  gameState.playerScore = 0;
  gameState.cpuScore = 0;
  gameState.target = null;
  gameState.lastMilestone = 0;
  gameState.isAnimating = false;
}
