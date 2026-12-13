const VALID_THROWS = Array.of(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);

function getCpuThrow() {
  const history = gameState.playerHistory;
  const lastThrow = history.length > 0 ? history.at(history.length - 1) : null;

  if (gameState.difficulty === "EASY" || history.length < 2) {
    return VALID_THROWS.at(Math.floor(Math.random() * VALID_THROWS.length));
  }

  const counts = {};
  let favorite = lastThrow;
  let maxCount = 0;
  for (const num of history) {
    counts[num] = (counts[num] || 0) + 1;
    if (counts[num] > maxCount) {
      maxCount = counts[num];
      favorite = num;
    }
  }

  if (gameState.difficulty === "MEDIUM" && Math.random() < 0.35) {
    if (gameState.playerRole === "BOWL") return lastThrow;
    const safe = VALID_THROWS.filter((n) => n !== lastThrow);
    return safe.at(Math.floor(Math.random() * safe.length));
  }

  if (gameState.difficulty === "HARD" && Math.random() < 0.55) {
    if (gameState.playerRole === "BOWL") return favorite;
    const safe = VALID_THROWS.filter((n) => n !== favorite && n !== lastThrow);
    return safe.at(Math.floor(Math.random() * safe.length));
  }

  return VALID_THROWS.at(Math.floor(Math.random() * VALID_THROWS.length));
}
