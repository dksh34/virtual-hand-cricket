function handleThrowInput(playerNum) {
  if (gameState.isAnimating || gameState.phase === "GAME_OVER" || gameState.phase === "TOSS") {
    return;
  }

  gameState.isAnimating = true;
  const cpuNum = getCpuThrow();

  animateHandThrow(playerNum, cpuNum, () => {
    resolveTurn(playerNum, cpuNum);
    updateScoreboardUI();
    gameState.isAnimating = false;
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    handleThrowInput(Number(e.key));
  }
});
