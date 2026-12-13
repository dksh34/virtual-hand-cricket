const fxLayerEl = document.getElementById("fx-layer");
const bodyEl = document.getElementById("game-body");

const MEME_FILES = Array.of(
  "effects/memes/1.png",
  "effects/memes/2.png",
  "effects/memes/3.png",
  "effects/memes/4.png",
  "effects/memes/5.png",
  "effects/memes/6.png"
);

let lastMemeIndex = -1;
let isMemeActive = false;

function playSubtleMeme(onDone) {
  if (MEME_FILES.length === 0 || isMemeActive) {
    if (onDone) onDone();
    return;
  }

  isMemeActive = true;
  gameState.isPaused = true;

  let index = Math.floor(Math.random() * MEME_FILES.length);
  if (index === lastMemeIndex && MEME_FILES.length > 1) {
    index = (index + 1) % MEME_FILES.length;
  }
  lastMemeIndex = index;

  const stage = document.createElement("div");
  stage.className = "subtle-meme-stage";

  const img = document.createElement("img");
  img.src = MEME_FILES.at(index);
  img.className = "subtle-meme-full";
  img.onerror = () => {
    stage.remove();
    isMemeActive = false;
    gameState.isPaused = false;
    if (onDone) onDone();
  };

  stage.appendChild(img);
  document.body.appendChild(stage);

  setTimeout(() => {
    stage.remove();
    isMemeActive = false;
    gameState.isPaused = false;
    if (onDone) onDone();
  }, 4200);
}

function triggerCallout(text, styleClass = "") {
  const el = document.createElement("div");
  el.className = `callout ${styleClass}`;
  el.textContent = text;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}

function triggerScreenShake() {
  bodyEl.classList.remove("shake-screen");
  void bodyEl.offsetWidth;
  bodyEl.classList.add("shake-screen");
}

function playPlayerActionFX(eventType, value = 0, onComplete) {
  if (eventType === "FOUR") {
    triggerCallout("FOUR!", "callout-big");
    if (Math.random() < 0.45) {
      playSubtleMeme(onComplete);
      return;
    }
  } else if (eventType === "SIX") {
    triggerCallout("SIXER!", "callout-big");
    if (Math.random() < 0.65) {
      playSubtleMeme(onComplete);
      return;
    }
  } else if (eventType === "NINE") {
    triggerScreenShake();
    triggerCallout("9!", "callout-big");
    playSubtleMeme(onComplete);
    return;
  } else if (eventType === "MILESTONE") {
    triggerScreenShake();
    triggerCallout(`${value}!`, "callout-milestone");
    playSubtleMeme(onComplete);
    return;
  } else if (eventType === "RUNS" && value > 0) {
    triggerCallout(`+${value}`);
  }

  if (onComplete) onComplete();
}
