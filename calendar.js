/* =========================
   FocusOS AI Pro - Calendar System
   ========================= */

// Show current date info
function updateCalendar() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const formattedDate = now.toLocaleDateString(undefined, options);

    const calendarElement = document.getElementById("calendar");

    if (calendarElement) {
        calendarElement.innerText = formattedDate;
    }

}

// Highlight today's date (basic future-ready structure)
function getTodayInfo() {

    const today = new Date();

    return {
        day: today.getDate(),
        month: today.getMonth() + 1,
        year: today.getFullYear()
    };

}

// Init
document.addEventListener("DOMContentLoaded", () => {
    updateCalendar();
});