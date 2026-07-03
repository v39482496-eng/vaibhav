/* =========================
   FocusOS AI Pro - Stopwatch
   ========================= */

let swInterval;
let swHours = 0;
let swMinutes = 0;
let swSeconds = 0;
let swRunning = false;

// Update UI
function updateStopwatchUI() {

    const h = String(swHours).padStart(2, "0");
    const m = String(swMinutes).padStart(2, "0");
    const s = String(swSeconds).padStart(2, "0");

    const el = document.getElementById("stopwatch");

    if (el) {
        el.innerText = `${h}:${m}:${s}`;
    }

}

// Start Stopwatch
function startStopwatch() {

    if (swRunning) return;

    swRunning = true;

    swInterval = setInterval(() => {

        swSeconds++;

        if (swSeconds === 60) {
            swSeconds = 0;
            swMinutes++;
        }

        if (swMinutes === 60) {
            swMinutes = 0;
            swHours++;
        }

        updateStopwatchUI();

    }, 1000);

}

// Stop Stopwatch
function stopStopwatch() {

    clearInterval(swInterval);
    swRunning = false;

}

// Reset Stopwatch
function resetStopwatch() {

    clearInterval(swInterval);

    swHours = 0;
    swMinutes = 0;
    swSeconds = 0;
    swRunning = false;

    updateStopwatchUI();

}

// Init
document.addEventListener("DOMContentLoaded", updateStopwatchUI);