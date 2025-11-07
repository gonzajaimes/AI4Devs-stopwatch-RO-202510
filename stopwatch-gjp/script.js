let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let state = "stopped"; // "running", "paused"

const timeDisplay = document.getElementById("time");
const msDisplay = document.getElementById("milliseconds");
const startBtn = document.getElementById("startBtn");
const clearBtn = document.getElementById("clearBtn");

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;

  const h = String(hours).padStart(2, "0");
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  const msStr = String(milliseconds).padStart(3, "0");

  return { h, m, s, msStr };
}

function updateDisplay() {
  const now = Date.now();
  const diff = now - startTime + elapsedTime;
  const { h, m, s, msStr } = formatTime(diff);
  timeDisplay.textContent = `${h}:${m}:${s}`;
  msDisplay.textContent = msStr;
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);
  state = "running";
  startBtn.textContent = "Pause";
  startBtn.style.backgroundColor = "limegreen";
  startBtn.classList.remove("blue");
}

function pauseTimer() {
  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;
  state = "paused";
  startBtn.textContent = "Continue";
  startBtn.style.backgroundColor = "dodgerblue";
  startBtn.classList.add("blue");
}

function continueTimer() {
  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);
  state = "running";
  startBtn.textContent = "Pause";
  startBtn.style.backgroundColor = "limegreen";
  startBtn.classList.remove("blue");
}

function clearTimer() {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  state = "stopped";
  timeDisplay.textContent = "00:00:00";
  msDisplay.textContent = "000";
  startBtn.textContent = "Start";
  startBtn.style.backgroundColor = "limegreen";
  startBtn.classList.remove("blue");
}

startBtn.addEventListener("click", () => {
  if (state === "stopped") {
    startTimer();
  } else if (state === "running") {
    pauseTimer();
  } else if (state === "paused") {
    continueTimer();
  }
});

clearBtn.addEventListener("click", clearTimer);

