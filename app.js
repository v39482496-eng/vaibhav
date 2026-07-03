/* =========================
   FocusOS AI Pro - App Core
   ========================= */

// App Init
document.addEventListener("DOMContentLoaded", function () {

    console.log("FocusOS AI Pro Loaded 🚀");

    initApp();

});

// Initialize App
function initApp() {

    loadUserTheme();

    setupUI();

}

// UI Setup
function setupUI() {

    // You can later expand this for animations, loaders, etc.

    console.log("UI Ready");

}

// Navigate helper (future use)
function goTo(page) {

    window.location.href = page;

}

// Load theme from localStorage
function loadUserTheme() {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
    }

}

// Save theme
function saveTheme(theme) {

    localStorage.setItem("theme", theme);

}

// Toggle theme (basic version)
function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        saveTheme("dark");
    } else {
        saveTheme("light");
    }

}