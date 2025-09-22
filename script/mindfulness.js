// Breathing Text Synced with CSS Animation
const breathingText = document.getElementById("breathingText");

function updateBreathingText() {
  // 5s inhale, 5s exhale cycle
  let inhale = true;
  setInterval(() => {
    inhale = !inhale;
    breathingText.textContent = inhale ? "Inhale..." : "Exhale...";
  }, 5000); // changes every 5 seconds
}

updateBreathingText();

// --- Timer ---
let timer;
let totalTime = 10 * 60; // 10 minutes
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startTimerBtn");
const resetBtn = document.getElementById("resetTimerBtn");

function updateTimerDisplay(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
}

startBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = setInterval(() => {
    if(totalTime <= 0){
      clearInterval(timer);
      showConfetti?.();
      incrementSessions();
      totalTime = 10 * 60;
      updateTimerDisplay(totalTime);
      return;
    }
    totalTime--;
    updateTimerDisplay(totalTime);
  }, 1000);
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  totalTime = 10 * 60;
  updateTimerDisplay(totalTime);
});

// --- Ambient Sound ---
const ambientSound = document.getElementById("ambientSound");
const toggleSoundBtn = document.getElementById("toggleSoundBtn");
toggleSoundBtn.addEventListener("click", () => {
  if(ambientSound.paused){
    ambientSound.play();
    toggleSoundBtn.textContent = "🔈 Stop";
  } else {
    ambientSound.pause();
    toggleSoundBtn.textContent = "🔊 Play";
  }
});

// --- Sessions Tracking ---
const sessionsCount = document.getElementById("sessionsCount");
function loadSessions() {
  const count = localStorage.getItem("mindfulnessSessions") || 0;
  sessionsCount.textContent = `You have completed ${count} sessions`;
}
function incrementSessions() {
  let count = parseInt(localStorage.getItem("mindfulnessSessions") || 0);
  count++;
  localStorage.setItem("mindfulnessSessions", count);
  loadSessions();
}
loadSessions();
