// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const skipBtn = document.getElementById('skipBtn');
const sessionInput = document.getElementById('sessionLength');
const breakInput = document.getElementById('breakLength');
const modeLabel = document.getElementById('modeLabel');

// State
let isRunning = false;
let isSession = true;
let remaining = parseInt(sessionInput.value, 10) * 60;
let timerId = null;

// Helpers
function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateDisplay() {
  display.textContent = formatTime(remaining);
  modeLabel.textContent = isSession ? "Session" : "Break";
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerId = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      isSession = !isSession;
      remaining = (isSession ? sessionInput.value : breakInput.value) * 60;
    }
    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerId);
}

function resetTimer() {
  pauseTimer();
  isSession = true;
  remaining = sessionInput.value * 60;
  updateDisplay();
}

function skipTimer() {
  isSession = !isSession;
  remaining = (isSession ? sessionInput.value : breakInput.value) * 60;
  updateDisplay();
}

// Event listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
skipBtn.addEventListener('click', skipTimer);

// Init
updateDisplay();
