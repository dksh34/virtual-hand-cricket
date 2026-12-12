function checkMilestone(score) {
  const step = Math.floor(score / 50) * 50;
  if (step >= 50 && step > gameState.lastMilestone) {
    gameState.lastMilestone = step;
    return step;
  }
  return null;
}

function resolveTurn(playerNum, cpuNum) {
  const isOut = playerNum === cpuNum;

  if (gameState.playerRole === "BAT") {
    if (isOut) {
      playEventFX("OUT");
      endInnings();
      return;
    }

    // In hand cricket, 0 adds the bowler's number (defense rule)
    const runs = playerNum === 0 ? cpuNum : playerNum;
    gameState.playerScore += runs;
    triggerRunFX(runs, gameState.playerScore);

    if (gameState.phase === "BATTING_2" && gameState.playerScore >= gameState.target) {
      finishMatch("WIN");
    }
  } else {
    if (isOut) {
      playEventFX("OUT");
      endInnings();
      return;
    }

    const runs = cpuNum === 0 ? playerNum : cpuNum;
    gameState.cpuScore += runs;
    triggerRunFX(runs, gameState.cpuScore);

    if (gameState.phase === "BATTING_2" && gameState.cpuScore >= gameState.target) {
      finishMatch("LOSE");
    }
  }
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

    if (gameState.playerRole === "BAT") {
      gameState.target = gameState.playerScore + 1;
      gameState.playerRole = "BOWL";
      setStatusText(`Out! Defend ${gameState.target} runs.`);
    } else {
      gameState.target = gameState.cpuScore + 1;
      gameState.playerRole = "BAT";
      setStatusText(`Bowled! Chase ${gameState.target} runs.`);
    }
  } else {
    if (gameState.playerScore > gameState.cpuScore) {
      finishMatch("WIN");
    } else if (gameState.cpuScore > gameState.playerScore) {
      finishMatch("LOSE");
    } else {
      finishMatch("TIE");
    }
  }
}

function finishMatch(result) {
  gameState.phase = "GAME_OVER";
  if (result === "WIN") {
    playEventFX("WIN");
    setStatusText("Victory! Tap Restart to play again.");
  } else if (result === "LOSE") {
    playEventFX("LOSE");
    setStatusText("Match Over! Tap Restart to try again.");
  } else {
    triggerCallout("TIE MATCH!", "callout-milestone");
    setStatusText("It's a Tie! Tap Restart.");
  }
  toggleControls("RESTART");
}
