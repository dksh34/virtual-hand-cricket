function hideThrowBadges() {
  const cpuBadge = document.getElementById("cpu-num-badge");
  const playerBadge = document.getElementById("player-num-badge");
  if (cpuBadge) cpuBadge.style.display = "none";
  if (playerBadge) playerBadge.style.display = "none";
}

function showThrowBadges(playerNum, cpuNum) {
  const cpuBadge = document.getElementById("cpu-num-badge");
  const playerBadge = document.getElementById("player-num-badge");
  if (cpuBadge) {
    cpuBadge.textContent = cpuNum;
    cpuBadge.style.display = "flex";
  }
  if (playerBadge) {
    playerBadge.textContent = playerNum;
    playerBadge.style.display = "flex";
  }
}

function animateHandThrow(playerNum, cpuNum, callback) {
  const playerBox = document.querySelector(".player-box");
  const cpuBox = document.querySelector(".cpu-box");
  const playerImg = document.getElementById("player-hand");
  const cpuImg = document.getElementById("cpu-hand");

  hideThrowBadges();
  if (playerImg) playerImg.src = "hands/images/0.png";
  if (cpuImg) cpuImg.src = "hands/images/0.png";

  // Start 3-second full retract off screen
  if (playerBox) playerBox.classList.add("wind-up");
  if (cpuBox) cpuBox.classList.add("wind-up");

  // Suspense beat callouts while hands disappear
  triggerCallout("1...", "");
  setTimeout(() => triggerCallout("2...", ""), 1000);
  setTimeout(() => triggerCallout("3...", ""), 2000);

  // At 3.0s: KACHOW! Hands snap back in at lightning speed
  setTimeout(() => {
    if (playerImg) playerImg.src = `hands/images/${playerNum}.png`;
    if (cpuImg) cpuImg.src = `hands/images/${cpuNum}.png`;
    if (playerBox) playerBox.classList.remove("wind-up");
    if (cpuBox) cpuBox.classList.remove("wind-up");

    triggerHandReaction(playerBox, "kachow-snap");
    triggerHandReaction(cpuBox, "kachow-snap");
    showThrowBadges(playerNum, cpuNum);

    setTimeout(() => {
      if (playerNum === cpuNum) {
        triggerHandReaction(playerBox, "out-rattle");
        triggerHandReaction(cpuBox, "out-rattle");
      } else if (playerNum === 4 || playerNum === 6 || playerNum === 9) {
        triggerHandReaction(playerBox, "celebrate");
      }
      if (callback) callback();
    }, 280);
  }, 3000);
}

function triggerHandReaction(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  setTimeout(() => el.classList.remove(className), 500);
}
