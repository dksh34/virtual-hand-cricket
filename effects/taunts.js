const TAUNTS = {
  DOT: Array.of(
    "Scared to swing? 😴",
    "Zero runs! My grandma bats faster!",
    "Is that your best shot? 😂",
    "Dot ball! Tick-tock!"
  ),
  LOW_RUNS: Array.of(
    "Single? Really? Play bold!",
    "Tickling singles won't beat me!",
    "I can read your fingers already 👀"
  ),
  BIG_HIT: Array.of(
    "Okay, lucky shot! Won't happen again!",
    "Hey! Stop hitting my best ball! 😤",
    "Pure luck, try that again!"
  ),
  PLAYER_OUT: Array.of(
    "PACK YOUR BAGS! BYE BYE! 👋😂",
    "TOO EASY! Read you like a book!",
    "Walk back to the pavilion! 💀"
  ),
  CPU_OUT: Array.of(
    "Fluke delivery! Doesn't count! 😒",
    "My finger slipped!!",
    "Enjoy it while it lasts..."
  )
};

let tauntTimeout = null;

function triggerCpuTaunt(category) {
  const bubble = document.getElementById("cpu-taunt");
  const lines = TAUNTS[category];
  if (!bubble || !lines || lines.length === 0) return;

  const line = lines.at(Math.floor(Math.random() * lines.length));
  bubble.textContent = line;
  bubble.style.display = "block";

  if (tauntTimeout) clearTimeout(tauntTimeout);
  tauntTimeout = setTimeout(() => {
    bubble.style.display = "none";
  }, 3200);
}
