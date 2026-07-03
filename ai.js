/* =========================
   FocusOS AI Pro - AI Tools
   ========================= */

/* =========================
   NOTES SUMMARIZER
   ========================= */

function summarizeNotes() {

    const input = document.getElementById("studyNotes");

    const output = document.getElementById("studyOutput");

    if (!input || !output) return;

    const text = input.value.trim();

    if (!text) {
        output.innerText = "Please enter notes first.";
        return;
    }

    const words = text.split(" ");

    let summary = words.slice(0, 60).join(" ");

    if (words.length > 60) {
        summary += "...";
    }

    output.innerText = "📝 SUMMARY:\n\n" + summary;

}

/* =========================
   QUIZ GENERATOR
   ========================= */

function generateQuiz() {

    const input = document.getElementById("studyNotes");

    const output = document.getElementById("studyOutput");

    if (!input || !output) return;

    const text = input.value.trim();

    if (!text) {
        output.innerText = "Enter notes first.";
        return;
    }

    output.innerText = `
❓ QUIZ

1. What is the main idea?
2. Explain the topic in your words.
3. Write 3 key points.
4. Why is this important?
5. Give one real-life example.
`;

}

/* =========================
   FLASHCARDS GENERATOR
   ========================= */

function generateFlashcards() {

    const input = document.getElementById("studyNotes");

    const output = document.getElementById("studyOutput");

    if (!input || !output) return;

    const text = input.value.trim();

    if (!text) {
        output.innerText = "Enter notes first.";
        return;
    }

    const firstLine = text.split(".")[0];

    output.innerText = `
🎴 FLASHCARD

Q: ${firstLine}?

--------------------

A: Revise your notes and
understand the concept deeply.
`;

}

/* =========================
   AI HELPER (FUTURE READY)
   ========================= */

function askAI(question) {

    if (!question) {
        return "Please ask something.";
    }

    question = question.toLowerCase();

    if (question.includes("math")) {
        return "Focus on formulas, practice daily, and solve step-by-step problems.";
    }

    if (question.includes("science")) {
        return "Understand concepts, draw diagrams, and revise regularly.";
    }

    if (question.includes("study")) {
        return "Make a timetable, avoid distractions, and revise consistently.";
    }

    return "AI upgrade needed: Connect OpenAI or Gemini API for advanced answers.";
}