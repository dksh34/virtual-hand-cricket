const fxLayerEl = document.getElementById("fx-layer");
const bodyEl = document.getElementById("game-body");

const MEME_NUMBERS = Array.of(1, 2, 3, 4, 5, 6);
const MEME_EXTS = Array.of("png", "jpg", "jpeg", "webp", "PNG", "JPG");

let lastMemeIndex = -1;
let isMemeActive = false;

function loadMemeWithFallback(imgEl, memeNum, extIdx, onFail) {
  if (extIdx >= MEME_EXTS.length) {
    onFail();
    return;
  }
  const ext = MEME_EXTS.at(extIdx);
  imgEl.onerror = () => loadMemeWithFallback(imgEl, memeNum, extIdx + 1, onFail);
  imgEl.src = `effects/memes/${memeNum}.${ext}`;
}

function playSubtleMeme(onDone) {
  if (isMemeActive) {
    if (onDone) onDone();
    return;
  }

  isMemeActive = true;
  gameState.isPaused = true;

  let index = Math.floor(Math.random() * MEME_NUMBERS.length);
  if (index === lastMemeIndex && MEME_NUMBERS.length > 1) {
    index = (index + 1) % MEME_NUMBERS.length;
  }
  lastMemeIndex = index;

  const stage = document.createElement("div");
  stage.className = "subtle-meme-stage";

  const img = document.createElement("img");
  img.className = "subtle-meme-full";

  loadMemeWithFallback(img, MEME_NUMBERS.at(index), 0, () => {
    stage.remove();
    isMemeActive = false;
    gameState.isPaused = false;
    if (onDone) onDone();
  });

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
  setTimeout(() => el.remove(), 900);
}

function triggerScreenShake() {
  bodyEl.classList.remove("shake-screen");
  void bodyEl.offsetWidth;
  bodyEl.classList.add("shake-screen");
}

function playPlayerActionFX(eventType, value = 0, onComplete) {
  if (eventType === "FOUR") {
    triggerCallout("FOUR!", "callout-big");
    if (Math.random() < 0.6) {
      playSubtleMeme(onComplete);
      return;
    }
  } else if (eventType === "SIX") {
    triggerCallout("SIXER!", "callout-big");
    if (Math.random() < 0.75) {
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
