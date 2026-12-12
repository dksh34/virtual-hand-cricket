let matchNumber = 0;

const gameState = {
  phase: "TOSS_CALL",
  tossCaller: "PLAYER", // Alternates "PLAYER" and "CPU" every match
  tossCall: null,
  playerRole: "BAT",
  playerScore: 0,
  cpuScore: 0,
  target: null,
  lastMilestone: 0,
  isAnimating: false
};

function resetGameState() {
  matchNumber += 1;
  gameState.tossCaller = matchNumber % 2 === 1 ? "PLAYER" : "CPU";
  gameState.phase = "TOSS_CALL";
  gameState.tossCall = null;
  gameState.playerRole = "BAT";
  gameState.playerScore = 0;
  gameState.cpuScore = 0;
  gameState.target = null;
  gameState.lastMilestone = 0;
  gameState.isAnimating = false;
}
