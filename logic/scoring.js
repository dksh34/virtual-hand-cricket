function checkMilestone(score) {
  const step = Math.floor(score / 50) * 50;
  if (step >= 50 && step > gameState.lastMilestone) {
    gameState.lastMilestone = step;
    return step;
  }
  return null;
}

function showOutScreen(title, subtitle, onComplete) {
  triggerScreenShake();
  const outScreen = document.getElementById("out-screen");
  const outTitle = document.getElementById("out-title");
  const outSub = document.getElementById("out-subtitle");

  if (outTitle) outTitle.textContent = title;
  if (outSub) outSub.textContent = subtitle;
  if (outScreen) outScreen.style.display = "flex";

  setTimeout(() => {
    if (outScreen) outScreen.style.display = "none";
    if (gameState.playerRole === "BAT") {
      playSubtleMeme(onComplete);
    } else if (onComplete) {
      onComplete();
    }
  }, 2600);
}

function resolveTurn(playerNum, cpuNum, onTurnDone) {
  gameState.playerHistory.push(playerNum);
  if (gameState.isSuperOver) {
    gameState.ballsLeft -= 1;
  }

  const isOut = playerNum === cpuNum;

  if (isOut) {
    const whoOut = gameState.playerRole === "BAT" ? "YOU'RE OUT!" : "COMPUTER IS OUT!";
    setStatusText(whoOut);
    showOutScreen(whoOut, `Both threw ${playerNum}!`, () => {
      endInnings();
      if (onTurnDone) onTurnDone();
    });
    return;
  }

  if (gameState.playerRole === "BAT") {
    const runs = playerNum === 0 ? cpuNum : playerNum;
    gameState.playerScore += runs;
    setStatusText(`You threw ${playerNum}, CPU threw ${cpuNum} (+${runs} runs)`);

    triggerPlayerFX(runs, gameState.playerScore, () => {
      if (gameState.phase === "BATTING_2" && gameState.playerScore >= gameState.target) {
        finishMatch("WIN");
        if (onTurnDone) onTurnDone();
        return;
      }
      finishNormalBall(onTurnDone);
    });
  } else {
    const runs = cpuNum === 0 ? playerNum : cpuNum;
    gameState.cpuScore += runs;
    setStatusText(`CPU threw ${cpuNum}, You threw ${playerNum} (+${runs} runs)`);
    if (runs > 0) triggerCallout(`+${runs}`);

    if (gameState.phase === "BATTING_2" && gameState.cpuScore >= gameState.target) {
      setTimeout(() => {
        finishMatch("LOSE");
        if (onTurnDone) onTurnDone();
      }, 1500);
      return;
    }
    finishNormalBall(onTurnDone);
  }
}

function finishNormalBall(onTurnDone) {
  if (gameState.isSuperOver && gameState.ballsLeft <= 0) {
    setStatusText("Super Over Innings Complete!");
    setTimeout(() => {
      endInnings();
      if (onTurnDone) onTurnDone();
    }, 1500);
    return;
  }

  setTimeout(() => {
    if (onTurnDone) onTurnDone();
  }, 3000);
}

function triggerPlayerFX(runs, totalScore, onComplete) {
  const milestone = checkMilestone(totalScore);
  if (milestone) {
    playPlayerActionFX("MILESTONE", milestone, onComplete);
  } else if (runs === 4) {
    playPlayerActionFX("FOUR", 4, onComplete);
  } else if (runs === 6) {
    playPlayerActionFX("SIX", 6, onComplete);
  } else if (runs === 9) {
    playPlayerActionFX("NINE", 9, onComplete);
  } else {
    playPlayerActionFX("RUNS", runs, onComplete);
  }
}

function endInnings() {
  if (gameState.phase === "BATTING_1") {
    gameState.phase = "BATTING_2";
    gameState.lastMilestone = 0;
    gameState.ballsLeft = 6;
    hideThrowBadges();
    document.getElementById("player-hand").src = "hands/images/0.png";
    document.getElementById("cpu-hand").src = "hands/images/0.png";

    if (gameState.playerRole === "BAT") {
      gameState.target = gameState.playerScore + 1;
      gameState.playerRole = "BOWL";
      showReadyScreen("2ND INNINGS!", `Defend ${gameState.target} runs — You are Bowling!`);
    } else {
      gameState.target = gameState.cpuScore + 1;
      gameState.playerRole = "BAT";
      showReadyScreen("2ND INNINGS!", `Chase ${gameState.target} runs — You are Batting!`);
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
  hideThrowBadges();

  showReadyScreen(
    "MATCH TIED! SUPER OVER!",
    gameState.playerRole === "BAT" ? "6-Ball Tie-Breaker — You Bat First!" : "6-Ball Tie-Breaker — You Bowl First!"
  );
}

function finishMatch(result) {
  gameState.phase = "GAME_OVER";
  stopShotTimer();
  toggleControls("NONE");

  const showEndModal = () => {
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
    } else {
      if (endImg) {
        endImg.style.display = "inline-block";
        endImg.src = "ui/images/lost.png";
      }
      if (endTitle) endTitle.textContent = "COMPUTER WINS!";
    }

    if (endScreen) endScreen.style.display = "flex";
  };

  if (result === "WIN") {
    playSubtleMeme(showEndModal);
  } else {
    showEndModal();
  }
}
