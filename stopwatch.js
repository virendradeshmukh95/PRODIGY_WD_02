let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 1;
let clockInterval = null;

const display = document.getElementById("display");
const lapsList = document.getElementById("lapsList");
const controls = document.getElementById("controls");

/* FORMAT TIME */
function formatTime(ms) {
  const milliseconds = Math.floor((ms % 1000) / 10);
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);

  return (
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + ":" +
    String(milliseconds).padStart(2, "0")
  );
}

/* STOPWATCH */
function startStopwatch() {
  if (timerInterval) return;
  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 10);
}

function pauseStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetStopwatch() {
  pauseStopwatch();
  elapsedTime = 0;
  lapCount = 1;
  display.textContent = "00:00:00";
  lapsList.innerHTML = "";
}

function lapTime() {
  if (!elapsedTime) return;
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount}: ${formatTime(elapsedTime)}`;
  lapsList.appendChild(li);
  lapCount++;
}

/* CURRENT TIME CLOCK */
function showClock() {
  clearInterval(timerInterval);
  clearInterval(clockInterval);
  controls.style.display = "none";
  lapsList.innerHTML = "";

  clockInterval = setInterval(() => {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    display.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

/* SWITCH BACK TO STOPWATCH */
function showStopwatch() {
  clearInterval(clockInterval);
  display.textContent = "00:00:00";
  controls.style.display = "flex";
}