/* =========================
   FocusOS AI Pro - Pomodoro Timer
   ========================= */

let timer;
let minutes = 25;
let seconds = 0;
let isRunning = false;

// Update display
function updateTimerUI() {

    const minDisplay = String(minutes).padStart(2, "0");
    const secDisplay = String(seconds).padStart(2, "0");

    const timerElement = document.getElementById("timer");

    if (timerElement) {
        timerElement.innerText = `${minDisplay}:${secDisplay}`;
    }

}

// Start Timer
function startTimer() {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        if (seconds === 0) {

            if (minutes === 0) {

                clearInterval(timer);
                isRunning = false;

                alert("🎉 Focus Session Completed!");

                resetTimer();

                return;
            }

            minutes--;
            seconds = 59;

        } else {
            seconds--;
        }

        updateTimerUI();

    }, 1000);

}

// Pause Timer
function pauseTimer() {

    clearInterval(timer);
    isRunning = false;

}

// Reset Timer
function resetTimer() {

    clearInterval(timer);

    minutes = 25;
    seconds = 0;
    isRunning = false;

    updateTimerUI();

}

// Initialize
document.addEventListener("DOMContentLoaded", updateTimerUI);