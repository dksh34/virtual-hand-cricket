const VALID_THROWS = Array.of(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);

function getCpuThrow() {
  const history = gameState.playerHistory;
  const lastThrow = history.length > 0 ? history.at(history.length - 1) : null;
  const prevThrow = history.length > 1 ? history.at(history.length - 2) : null;

  // During the Toss, keep it pure 50/50 random
  if (gameState.phase === "TOSS_THROW") {
    return VALID_THROWS.at(Math.floor(Math.random() * VALID_THROWS.length));
  }

  // EASY MODE: Computer goes easy on you!
  if (gameState.difficulty === "EASY") {
    if (gameState.playerRole === "BAT") {
      // 70% chance CPU actively avoids matching your recent throws so you survive easily
      if (Math.random() < 0.7 && lastThrow !== null) {
        const safeForPlayer = VALID_THROWS.filter((n) => n !== lastThrow && n !== prevThrow);
        return safeForPlayer.at(Math.floor(Math.random() * safeForPlayer.length));
      }
    } else {
      // When CPU is batting on Easy, it mostly throws low 0-4 numbers
      const lowThrows = Array.of(0, 1, 2, 3, 4);
      return lowThrows.at(Math.floor(Math.random() * lowThrows.length));
    }
    return VALID_THROWS.at(Math.floor(Math.random() * VALID_THROWS.length));
  }

  // Build frequency map of player's throws for Medium & Hard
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

  // MEDIUM MODE: Balanced random with occasional habit reading (30%)
  if (gameState.difficulty === "MEDIUM" && history.length >= 2 && Math.random() < 0.30) {
    if (gameState.playerRole === "BAT") return lastThrow;
    const safe = VALID_THROWS.filter((n) => n !== lastThrow);
    return safe.at(Math.floor(Math.random() * safe.length));
  }

  // HARD MODE: Ruthless AI that reads your habits & loves big shots (65%)
  if (gameState.difficulty === "HARD" && history.length >= 1) {
    if (gameState.playerRole === "BAT" && Math.random() < 0.65) {
      // Predicts your favorite shot or repeats
      return Math.random() < 0.6 ? favorite : lastThrow;
    }
    if (gameState.playerRole === "BOWL") {
      // Dodges your favorite deliveries and goes for 6, 8, 9
      const aggressive = VALID_THROWS.filter((n) => n !== favorite && n !== lastThrow && n >= 4);
      if (aggressive.length > 0 && Math.random() < 0.75) {
        return aggressive.at(Math.floor(Math.random() * aggressive.length));
      }
    }
  }

  return VALID_THROWS.at(Math.floor(Math.random() * VALID_THROWS.length));
}
