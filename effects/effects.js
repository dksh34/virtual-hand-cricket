const fxLayerEl = document.getElementById("fx-layer");
const bodyEl = document.getElementById("game-body");

const MEME_FILES = Array.of(
  "effects/memes/meme1.png",
  "effects/memes/meme2.png",
  "effects/memes/meme3.png",
  "effects/memes/meme4.png",
  "effects/memes/meme5.png",
  "effects/memes/meme6.png"
);

let lastMemeIndex = -1;

function spawnSubtleMeme() {
  if (MEME_FILES.length === 0) return;

  let index = Math.floor(Math.random() * MEME_FILES.length);
  if (index === lastMemeIndex && MEME_FILES.length > 1) {
    index = (index + 1) % MEME_FILES.length;
  }
  lastMemeIndex = index;

  const side = Math.random() < 0.5 ? "left-side" : "right-side";
  const img = document.createElement("img");
  img.src = MEME_FILES.at(index);
  img.className = `subtle-meme ${side}`;
  img.onerror = () => img.remove();
  document.body.appendChild(img);

  setTimeout(() => img.remove(), 3500);
}

function triggerCallout(text, styleClass = "") {
  const el = document.createElement("div");
  el.className = `callout ${styleClass}`;
  el.textContent = text;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function triggerOutSequence(onComplete) {
  triggerScreenShake();
  spawnSubtleMeme();

  const img = document.createElement("img");
  img.src = "ui/images/out.png";
  img.className = "out-banner-img";
  img.onerror = () => {
    img.remove();
    triggerCallout("OUT!", "callout-big");
  };
  fxLayerEl.appendChild(img);

  setTimeout(() => {
    img.remove();
    if (onComplete) onComplete();
  }, 1350);
}

function triggerScreenShake() {
  bodyEl.classList.remove("shake-screen");
  void bodyEl.offsetWidth;
  bodyEl.classList.add("shake-screen");
}

function playEventFX(eventType, value = 0) {
  if (eventType === "FOUR") {
    triggerCallout("FOUR!", "callout-big");
    if (Math.random() < 0.45) spawnSubtleMeme();
  } else if (eventType === "SIX") {
    triggerCallout("SIXER!", "callout-big");
    if (Math.random() < 0.65) spawnSubtleMeme();
  } else if (eventType === "NINE") {
    triggerScreenShake();
    triggerCallout("9!", "callout-big");
    spawnSubtleMeme();
  } else if (eventType === "MILESTONE") {
    triggerScreenShake();
    triggerCallout(`${value}!`, "callout-milestone");
    spawnSubtleMeme();
  } else if (eventType === "RUNS") {
    triggerCallout(`+${value}`);
    if (Math.random() < 0.18) spawnSubtleMeme();
  }
}
