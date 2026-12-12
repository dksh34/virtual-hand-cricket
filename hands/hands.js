const playerHandEl = document.getElementById("player-hand");
const botHandEl = document.getElementById("bot-hand");

function animateHandThrow(playerNum, botNum, onRevealComplete) {
  playerHandEl.classList.add("retreat");
  botHandEl.classList.add("retreat");

  setTimeout(() => {
    playerHandEl.src = `hands/images/${playerNum}.png`;
    botHandEl.src = `hands/images/${botNum}.png`;

    playerHandEl.classList.remove("retreat");
    botHandEl.classList.remove("retreat");

    setTimeout(() => {
      if (onRevealComplete) onRevealComplete();
    }, 350);
  }, 320);
}
