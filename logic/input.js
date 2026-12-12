function handleThrowInput(playerNum) {
  if (gameState.isAnimating || gameState.phase === "GAME_OVER" || gameState.phase === "TOSS_CALL" || gameState.phase === "TOSS_CHOICE") {
    return;
  }

  gameState.isAnimating = true;
  const cpuNum = getCpuThrow();

  animateHandThrow(playerNum, cpuNum, () => {
    if (gameState.phase === "TOSS_THROW") {
      resolveTossThrow(playerNum, cpuNum);
    } else {
      resolveTurn(playerNum, cpuNum);
    }
    updateScoreboardUI();
    gameState.isAnimating = false;
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    handleThrowInput(Number(e.key));
  }
});
