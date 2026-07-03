/* =========================
   FocusOS AI Pro - Notifications
   ========================= */

function requestNotificationPermission() {

    if ("Notification" in window) {
        Notification.requestPermission();
    }

}

function showNotification(title, message) {

    if (Notification.permission === "granted") {

        new Notification(title, {
            body: message,
            icon: "../assets/icons/icon-192.png"
        });

    }

}

// Example auto reminder
function studyReminder() {

    showNotification(
        "FocusOS Reminder",
        "Time to focus on your studies! 📚"
    );

}