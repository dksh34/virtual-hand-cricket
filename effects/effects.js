const fxLayerEl = document.getElementById("fx-layer");
const bodyEl = document.getElementById("game-body");

function triggerCallout(text, styleClass = "") {
  const el = document.createElement("div");
  el.className = `callout ${styleClass}`;
  el.textContent = text;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

function triggerScreenShake() {
  bodyEl.classList.remove("shake-screen");
  void bodyEl.offsetWidth;
  bodyEl.classList.add("shake-screen");
}

function playEventFX(eventType, value = 0) {
  if (eventType === "OUT") {
    triggerScreenShake();
    triggerCallout("OUT!", "callout-out");
  } else if (eventType === "FOUR") {
    triggerCallout("FOUR!", "callout-big");
  } else if (eventType === "SIX") {
    triggerCallout("SIXER!", "callout-big");
  } else if (eventType === "NINE") {
    triggerScreenShake();
    triggerCallout("9!", "callout-big");
  } else if (eventType === "MILESTONE") {
    triggerScreenShake();
    triggerCallout(`${value}!`, "callout-milestone");
  } else if (eventType === "WIN") {
    triggerCallout("YOU WON!!", "callout-milestone");
  } else if (eventType === "LOSE") {
    triggerScreenShake();
    triggerCallout("COMPUTER WINS!", "callout-out");
  } else if (eventType === "RUNS") {
    triggerCallout(`+${value}`);
  }
}
