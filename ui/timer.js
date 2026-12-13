let timerInterval = null;
let timeRemaining = 5.0;
let maxTurnTime = 5.0;

function getDifficultyTime() {
  if (gameState.difficulty === "EASY") return 7.0;
  if (gameState.difficulty === "HARD") return 3.5;
  return 5.0;
}

function startShotTimer() {
  stopShotTimer();
  const timerBox = document.getElementById("timer-box");
  const timerText = document.getElementById("timer-text");
  const timerFill = document.getElementById("timer-fill");

  maxTurnTime = getDifficultyTime();
  timeRemaining = maxTurnTime;

  if (timerBox) timerBox.style.display = "block";
  if (timerText) timerText.textContent = `${timeRemaining.toFixed(1)}s`;
  if (timerFill) {
    timerFill.style.width = "100%";
    timerFill.style.backgroundColor = "#2f7d4c";
  }

  timerInterval = setInterval(() => {
    if (gameState.isAnimating || gameState.phase === "GAME_OVER" || gameState.phase === "START") {
      return;
    }

    timeRemaining = Math.max(0, timeRemaining - 0.1);
    const pct = (timeRemaining / maxTurnTime) * 100;

    if (timerText) timerText.textContent = `${timeRemaining.toFixed(1)}s`;
    if (timerFill) {
      timerFill.style.width = `${pct}%`;
      if (timeRemaining <= 1.8) {
        timerFill.style.backgroundColor = "#c93b2b";
      } else if (timeRemaining <= 3.2) {
        timerFill.style.backgroundColor = "#d97724";
      }
    }

    if (timeRemaining <= 0) {
      stopShotTimer();
      handleShotTimeout();
    }
  }, 100);
}

function stopShotTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const timerBox = document.getElementById("timer-box");
  if (timerBox) timerBox.style.display = "none";
}

function handleShotTimeout() {
  if (gameState.phase === "TOSS_THROW") {
    handleThrowInput(Math.floor(Math.random() * 10));
    return;
  }

  gameState.isAnimating = true;
  setStatusText("Time's up! Timed Out!");
  triggerOutSequence(() => {
    endInnings();
    updateScoreboardUI();
    gameState.isAnimating = false;
    if (gameState.phase === "BATTING_1" || gameState.phase === "BATTING_2") {
      startShotTimer();
    }
  });
}
