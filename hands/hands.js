function animateHandThrow(playerNum, cpuNum, callback) {
  const playerImg = document.getElementById("player-hand");
  const cpuImg = document.getElementById("cpu-hand");

  if (playerImg) playerImg.src = `hands/images/${playerNum}.png`;
  if (cpuImg) cpuImg.src = `hands/images/${cpuNum}.png`;

  setTimeout(() => {
    if (callback) callback();
  }, 250);
}
