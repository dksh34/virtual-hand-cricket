function animateHandThrow(playerNum, cpuNum, callback) {
  const playerBox = document.querySelector(".player-box");
  const cpuBox = document.querySelector(".cpu-box");
  const playerImg = document.getElementById("player-hand");
  const cpuImg = document.getElementById("cpu-hand");

  if (playerImg) playerImg.src = "hands/images/0.png";
  if (cpuImg) cpuImg.src = "hands/images/0.png";
  if (playerBox) playerBox.classList.add("wind-up");
  if (cpuBox) cpuBox.classList.add("wind-up");

  setTimeout(() => {
    if (playerImg) playerImg.src = `hands/images/${playerNum}.png`;
    if (cpuImg) cpuImg.src = `hands/images/${cpuNum}.png`;
    if (playerBox) playerBox.classList.remove("wind-up");
    if (cpuBox) cpuBox.classList.remove("wind-up");

    setTimeout(() => {
      if (playerNum === cpuNum) {
        triggerHandReaction(playerBox, "out-rattle");
        triggerHandReaction(cpuBox, "out-rattle");
      } else if (playerNum === 4 || playerNum === 6 || playerNum === 9) {
        triggerHandReaction(playerBox, "celebrate");
      }
      if (callback) callback();
    }, 170);
  }, 150);
}

function triggerHandReaction(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  setTimeout(() => el.classList.remove(className), 460);
}
