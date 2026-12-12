const playerScoreEl = document.getElementById("player-score");
const cpuScoreEl = document.getElementById("cpu-score");
const targetDisplayEl = document.getElementById("target-display");
const statusTextEl = document.getElementById("status-text");
const tossPanelEl = document.getElementById("toss-panel");
const numberPadEl = document.getElementById("number-pad");
const restartBtnEl = document.getElementById("restart-btn");

function setStatusText(text) {
  if (statusTextEl) statusTextEl.textContent = text;
}

function updateScoreboardUI() {
  if (playerScoreEl) playerScoreEl.textContent = gameState.playerScore;
  if (cpuScoreEl) cpuScoreEl.textContent = gameState.cpuScore;
  if (targetDisplayEl) {
    targetDisplayEl.textContent = gameState.target ? `Target: ${gameState.target}` : "1st Innings";
  }
}

function toggleControls(mode) {
  if (tossPanelEl) tossPanelEl.style.display = mode === "TOSS" ? "flex" : "none";
  if (numberPadEl) numberPadEl.style.display = mode === "PLAY" ? "grid" : "none";
  if (restartBtnEl) restartBtnEl.style.display = mode === "RESTART" ? "inline-block" : "none";
}

function startMatch(choice) {
  gameState.playerRole = choice; // "BAT" or "BOWL"
  gameState.phase = "BATTING_1";
  toggleControls("PLAY");
  updateScoreboardUI();
  setStatusText(choice === "BAT" ? "Your turn to Bat!" : "Your turn to Bowl!");
}

function initGame() {
  resetGameState();
  updateScoreboardUI();
  toggleControls("TOSS");
  setStatusText("Choose Bat or Bowl to start!");
}

window.addEventListener("DOMContentLoaded", initGame);
