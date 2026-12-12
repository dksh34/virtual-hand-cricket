function flashPadButton(num) {
  const buttons = document.querySelectorAll("#number-pad button");
  const targetBtn = buttons[num];
  if (!targetBtn) return;

  targetBtn.classList.add("key-active");
  setTimeout(() => targetBtn.classList.remove("key-active"), 150);
}

function handleThrowInput(playerNum) {
  if (
    gameState.isAnimating ||
    gameState.phase === "GAME_OVER" ||
    gameState.phase === "TOSS_CALL" ||
    gameState.phase === "TOSS_CHOICE"
  ) {
    return;
  }

  flashPadButton(playerNum);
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
  if (e.repeat) return;

  let pressedNum = null;

  if (e.key >= "0" && e.key <= "9") {
    pressedNum = Number(e.key);
  } else if (e.code && e.code.startsWith("Digit")) {
    pressedNum = Number(e.code.replace("Digit", ""));
  } else if (e.code && e.code.startsWith("Numpad")) {
    const num = Number(e.code.replace("Numpad", ""));
    if (!Number.isNaN(num) && num >= 0 && num <= 9) {
      pressedNum = num;
    }
  }

  if (pressedNum !== null) {
    e.preventDefault();
    handleThrowInput(pressedNum);
  }
});
