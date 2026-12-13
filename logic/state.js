let matchNumber = 0;

const gameState = {
  phase: "START",
  isSuperOver: false,
  difficulty: "EASY",
  tossCaller: "PLAYER",
  tossCall: null,
  playerRole: "BAT",
  playerScore: 0,
  cpuScore: 0,
  ballsLeft: 6,
  target: null,
  lastMilestone: 0,
  playerHistory: Array.of(),
  isAnimating: false
};

function resetGameState() {
  matchNumber += 1;
  gameState.tossCaller = matchNumber % 2 === 1 ? "PLAYER" : "CPU";
  gameState.phase = "TOSS_CALL";
  gameState.isSuperOver = false;
  gameState.tossCall = null;
  gameState.playerRole = "BAT";
  gameState.playerScore = 0;
  gameState.cpuScore = 0;
  gameState.ballsLeft = 6;
  gameState.target = null;
  gameState.lastMilestone = 0;
  gameState.playerHistory = Array.of();
  gameState.isAnimating = false;
}
