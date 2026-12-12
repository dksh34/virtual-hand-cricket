const playerScoreEl = document.getElementById("player-score");
const cpuScoreEl = document.getElementById("cpu-score");
const targetDisplayEl = document.getElementById("target-display");
const statusTextEl = document.getElementById("status-text");
const tossPanelEl = document.getElementById("toss-panel");
const rolePanelEl = document.getElementById("role-panel");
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
  if (tossPanelEl) tossPanelEl.style.display = mode === "TOSS_CALL" ? "flex" : "none";
  if (rolePanelEl) rolePanelEl.style.display = mode === "TOSS_CHOICE" ? "flex" : "none";
  if (numberPadEl) numberPadEl.style.display = mode === "PLAY" ? "grid" : "none";
  if (restartBtnEl) restartBtnEl.style.display = mode === "RESTART" ? "inline-block" : "none";
}

function pickOddEven(call) {
  gameState.tossCall = call;
  gameState.phase = "TOSS_THROW";
  toggleControls("PLAY");
  setStatusText(`You called ${call}! Throw a hand (0–9) for the toss.`);
}

function resolveTossThrow(playerNum, cpuNum) {
  const sum = playerNum + cpuNum;
  const result = sum % 2 === 0 ? "EVEN" : "ODD";

  const playerWonToss =
    (gameState.tossCaller === "PLAYER" && result === gameState.tossCall) ||
    (gameState.tossCaller === "CPU" && result !== gameState.tossCall);

  if (playerWonToss) {
    gameState.phase = "TOSS_CHOICE";
    toggleControls("TOSS_CHOICE");
    setStatusText(`${playerNum} + ${cpuNum} = ${sum} (${result})! You won the toss!`);
  } else {
    const cpuChoice = Math.random() < 0.5 ? "BAT" : "BOWL";
    const playerRole = cpuChoice === "BAT" ? "BOWL" : "BAT";
    setStatusText(`${playerNum} + ${cpuNum} = ${sum} (${result})! Computer won & chose to ${cpuChoice}.`);
    startMatch(playerRole, true);
  }
}

function startMatch(choice, keepStatus = false) {
  gameState.playerRole = choice;
  gameState.phase = "BATTING_1";
  toggleControls("PLAY");
  updateScoreboardUI();
  if (!keepStatus) {
    setStatusText(choice === "BAT" ? "Your turn to Bat!" : "Your turn to Bowl!");
  }
}

function initGame() {
  resetGameState();
  updateScoreboardUI();

  if (gameState.tossCaller === "PLAYER") {
    toggleControls("TOSS_CALL");
    setStatusText("Your Toss! Call Odd or Even:");
  } else {
    const cpuCall = Math.random() < 0.5 ? "ODD" : "EVEN";
    gameState.tossCall = cpuCall;
    gameState.phase = "TOSS_THROW";
    toggleControls("PLAY");
    setStatusText(`Computer's Toss! It called ${cpuCall}. Throw a hand (0–9)!`);
  }
}

window.addEventListener("DOMContentLoaded", initGame);
