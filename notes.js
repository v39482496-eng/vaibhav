/* =========================
   FocusOS AI Pro - Notes System
   ========================= */

// Save notes
function saveNotes() {

    const notesArea = document.getElementById("notes");

    if (!notesArea) return;

    const text = notesArea.value;

    localStorage.setItem("focusos_notes", text);

}

// Load notes
function loadNotes() {

    const notesArea = document.getElementById("notes");

    if (!notesArea) return;

    const saved = localStorage.getItem("focusos_notes");

    if (saved) {
        notesArea.value = saved;
    }

}

// Auto-save while typing
document.addEventListener("DOMContentLoaded", () => {

    const notesArea = document.getElementById("notes");

    if (notesArea) {

        notesArea.addEventListener("input", () => {
            saveNotes();
        });

    }

    loadNotes();

});