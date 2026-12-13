const playerScoreEl = document.getElementById("player-score");
const cpuScoreEl = document.getElementById("cpu-score");
const roleDisplayEl = document.getElementById("role-display");
const targetDisplayEl = document.getElementById("target-display");
const ballsDisplayEl = document.getElementById("balls-display");
const statusTextEl = document.getElementById("status-text");
const tossPanelEl = document.getElementById("toss-panel");
const rolePanelEl = document.getElementById("role-panel");
const numberPadEl = document.getElementById("number-pad");

let pendingPhaseAfterReady = "BATTING_1";

function setStatusText(text) {
  if (statusTextEl) statusTextEl.textContent = text;
}

function updateScoreboardUI() {
  if (playerScoreEl) playerScoreEl.textContent = gameState.playerScore;
  if (cpuScoreEl) cpuScoreEl.textContent = gameState.cpuScore;

  const hudRoleImg = document.getElementById("hud-role-img");
  if (roleDisplayEl) {
    if (gameState.phase === "BATTING_1" || gameState.phase === "BATTING_2") {
      const isBat = gameState.playerRole === "BAT";
      roleDisplayEl.textContent = isBat ? "You: Batting" : "You: Bowling";
      if (hudRoleImg) {
        hudRoleImg.src = isBat ? "ui/images/batting.png" : "ui/images/bowling.png";
        hudRoleImg.style.display = "inline-block";
      }
    } else {
      roleDisplayEl.textContent = "Role: Toss";
      if (hudRoleImg) hudRoleImg.style.display = "none";
    }
  }

  if (targetDisplayEl) {
    targetDisplayEl.textContent = gameState.target ? `Target: ${gameState.target}` : "1st Innings";
  }

  if (ballsDisplayEl) {
    if (gameState.isSuperOver) {
      ballsDisplayEl.style.display = "block";
      ballsDisplayEl.textContent = `Super Over Balls: ${gameState.ballsLeft}`;
    } else {
      ballsDisplayEl.style.display = "none";
    }
  }
}

function toggleControls(mode) {
  if (tossPanelEl) tossPanelEl.style.display = mode === "TOSS_CALL" ? "flex" : "none";
  if (rolePanelEl) rolePanelEl.style.display = mode === "TOSS_CHOICE" ? "flex" : "none";
  if (numberPadEl) numberPadEl.style.display = mode === "PLAY" ? "grid" : "none";
}

function selectDifficulty(level, btn) {
  gameState.difficulty = level;
  btn.parentElement.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function launchGame() {
  document.getElementById("start-screen").style.display = "none";
  initGame();
}

function playAgain() {
  document.getElementById("end-screen").style.display = "none";
  initGame();
}

function returnToMenu() {
  stopShotTimer();
  document.getElementById("end-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "flex";
  gameState.phase = "START";
}

function showReadyScreen(titleText, subtitleText) {
  pendingPhaseAfterReady = gameState.phase;
  gameState.phase = "READY_SCREEN";
  stopShotTimer();
  toggleControls("NONE");

  const readyScreen = document.getElementById("ready-screen");
  const readyTitle = document.getElementById("ready-title");
  const readySub = document.getElementById("ready-subtitle");
  const readyRoleImg = document.getElementById("ready-role-img");

  if (readyTitle) readyTitle.textContent = titleText;
  if (readySub) readySub.textContent = subtitleText;
  if (readyRoleImg) {
    readyRoleImg.src = gameState.playerRole === "BAT" ? "ui/images/batting.png" : "ui/images/bowling.png";
  }
  if (readyScreen) readyScreen.style.display = "flex";
}

function confirmReady() {
  document.getElementById("ready-screen").style.display = "none";
  gameState.phase = pendingPhaseAfterReady;
  hideThrowBadges();
  document.getElementById("player-hand").src = "hands/images/0.png";
  document.getElementById("cpu-hand").src = "hands/images/0.png";

  toggleControls("PLAY");
  updateScoreboardUI();
  setStatusText(gameState.playerRole === "BAT" ? "Your turn to Bat!" : "Your turn to Bowl!");
  startShotTimer();
}

function pickOddEven(call) {
  gameState.tossCall = call;
  gameState.phase = "TOSS_THROW";
  toggleControls("PLAY");
  setStatusText(`You called ${call}! Throw a hand (0–9) for the toss.`);
  startShotTimer();
}

function resolveTossThrow(playerNum, cpuNum) {
  const sum = playerNum + cpuNum;
  const result = sum % 2 === 0 ? "EVEN" : "ODD";

  const playerWonToss =
    (gameState.tossCaller === "PLAYER" && result === gameState.tossCall) ||
    (gameState.tossCaller === "CPU" && result !== gameState.tossCall);

  setStatusText(`${playerNum} + ${cpuNum} = ${sum} (${result})!`);

  setTimeout(() => {
    if (playerWonToss) {
      gameState.phase = "TOSS_CHOICE";
      toggleControls("TOSS_CHOICE");
      setStatusText(`${playerNum} + ${cpuNum} = ${sum} (${result})! You won the toss!`);
    } else {
      const cpuChoice = Math.random() < 0.5 ? "BAT" : "BOWL";
      const playerRole = cpuChoice === "BAT" ? "BOWL" : "BAT";
      prepareMatch(playerRole, `Computer won the toss & chose to ${cpuChoice}!`);
    }
  }, 2200);
}

function prepareMatch(choice, customSubtitle = null) {
  gameState.playerRole = choice;
  gameState.phase = "BATTING_1";
  const sub =
    customSubtitle ||
    (choice === "BAT" ? "You won the toss — You are Batting First!" : "You won the toss — You are Bowling First!");
  showReadyScreen("ARE YOU READY?", sub);
}

function initGame() {
  resetGameState();
  hideThrowBadges();
  updateScoreboardUI();
  document.getElementById("player-hand").src = "hands/images/0.png";
  document.getElementById("cpu-hand").src = "hands/images/0.png";

  if (gameState.tossCaller === "PLAYER") {
    toggleControls("TOSS_CALL");
    setStatusText("Your Toss! Call Odd or Even:");
  } else {
    const cpuCall = Math.random() < 0.5 ? "ODD" : "EVEN";
    gameState.tossCall = cpuCall;
    gameState.phase = "TOSS_THROW";
    toggleControls("PLAY");
    setStatusText(`Computer's Toss! It called ${cpuCall}. Throw a hand (0–9)!`);
    startShotTimer();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("start-screen");
  if (startScreen) {
    startScreen.style.display = "flex";
    gameState.phase = "START";
  } else {
    initGame();
  }
});
