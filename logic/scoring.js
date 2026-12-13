function checkMilestone(score) {
  const step = Math.floor(score / 50) * 50;
  if (step >= 50 && step > gameState.lastMilestone) {
    gameState.lastMilestone = step;
    return step;
  }
  return null;
}

function resolveTurn(playerNum, cpuNum, onTurnDone) {
  gameState.playerHistory.push(playerNum);
  if (gameState.isSuperOver) {
    gameState.ballsLeft -= 1;
  }

  const isOut = playerNum === cpuNum;

  if (isOut) {
    setStatusText("OUT!");
    triggerOutSequence(() => {
      endInnings();
      if (onTurnDone) onTurnDone();
    });
    return;
  }

  if (gameState.playerRole === "BAT") {
    const runs = playerNum === 0 ? cpuNum : playerNum;
    gameState.playerScore += runs;
    triggerRunFX(runs, gameState.playerScore);

    if (gameState.phase === "BATTING_2" && gameState.playerScore >= gameState.target) {
      finishMatch("WIN");
      if (onTurnDone) onTurnDone();
      return;
    }
  } else {
    const runs = cpuNum === 0 ? playerNum : cpuNum;
    gameState.cpuScore += runs;
    triggerRunFX(runs, gameState.cpuScore);

    if (gameState.phase === "BATTING_2" && gameState.cpuScore >= gameState.target) {
      finishMatch("LOSE");
      if (onTurnDone) onTurnDone();
      return;
    }
  }

  if (gameState.isSuperOver && gameState.ballsLeft <= 0) {
    setStatusText("Super Over Innings Complete!");
    setTimeout(() => {
      endInnings();
      if (onTurnDone) onTurnDone();
    }, 900);
    return;
  }

  if (onTurnDone) onTurnDone();
}

function triggerRunFX(runs, totalScore) {
  const milestone = checkMilestone(totalScore);
  if (milestone) {
    playEventFX("MILESTONE", milestone);
  } else if (runs === 4) {
    playEventFX("FOUR");
  } else if (runs === 6) {
    playEventFX("SIX");
  } else if (runs === 9) {
    playEventFX("NINE");
  } else if (runs > 0) {
    playEventFX("RUNS", runs);
  }
}

function endInnings() {
  if (gameState.phase === "BATTING_1") {
    gameState.phase = "BATTING_2";
    gameState.lastMilestone = 0;
    gameState.ballsLeft = 6;

    if (gameState.playerRole === "BAT") {
      gameState.target = gameState.playerScore + 1;
      gameState.playerRole = "BOWL";
      setStatusText(`Innings Break! Defend ${gameState.target} runs.`);
    } else {
      gameState.target = gameState.cpuScore + 1;
      gameState.playerRole = "BAT";
      setStatusText(`Innings Break! Chase ${gameState.target} runs.`);
    }
  } else {
    if (gameState.playerScore > gameState.cpuScore) {
      finishMatch("WIN");
    } else if (gameState.cpuScore > gameState.playerScore) {
      finishMatch("LOSE");
    } else {
      startSuperOver();
    }
  }
}

function startSuperOver() {
  gameState.isSuperOver = true;
  gameState.phase = "BATTING_1";
  gameState.playerScore = 0;
  gameState.cpuScore = 0;
  gameState.ballsLeft = 6;
  gameState.target = null;
  gameState.lastMilestone = 0;

  triggerCallout("MATCH TIED! SUPER OVER!", "callout-milestone");
  spawnSubtleMeme();
  setStatusText(`SUPER OVER! ${gameState.playerRole === "BAT" ? "You Bat First (6 Balls)" : "You Bowl First (6 Balls)"}`);
  updateScoreboardUI();
}

function finishMatch(result) {
  gameState.phase = "GAME_OVER";
  stopShotTimer();
  toggleControls("NONE");
  spawnSubtleMeme();

  const endScreen = document.getElementById("end-screen");
  const endImg = document.getElementById("end-banner-img");
  const endTitle = document.getElementById("end-title");
  const endSummary = document.getElementById("end-summary");

  if (endSummary) {
    endSummary.textContent = `You: ${gameState.playerScore}  |  Computer: ${gameState.cpuScore}`;
  }

  if (result === "WIN") {
    if (endImg) {
      endImg.style.display = "inline-block";
      endImg.src = "ui/images/won.png";
    }
    if (endTitle) endTitle.textContent = "YOU WON!!";
  } else if (result === "LOSE") {
    if (endImg) {
      endImg.style.display = "inline-block";
      endImg.src = "ui/images/lost.png";
    }
    if (endTitle) endTitle.textContent = "COMPUTER WINS!";
  }

  if (endScreen) endScreen.style.display = "flex";
}
