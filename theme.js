/* =========================
   FocusOS AI Pro - Theme System
   ========================= */

// Apply saved theme on load
document.addEventListener("DOMContentLoaded", function () {
    applySavedTheme();
});

// Apply theme from localStorage
function applySavedTheme() {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }

}

// Toggle Theme
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

}

// Optional: Smooth transition effect
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.transition = "0.3s ease-in-out";
});