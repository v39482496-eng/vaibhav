/* =========================
   FocusOS AI Pro - Tasks System
   ========================= */

let tasks = [];

// Load tasks from storage
function loadTasks() {

    const data = localStorage.getItem("focusos_tasks");

    if (data) {
        tasks = JSON.parse(data);
    }

    renderTasks();
    updateProgress();

}

// Save tasks
function saveTasks() {
    localStorage.setItem("focusos_tasks", JSON.stringify(tasks));
}

// Add task
function addTask() {

    const input = document.querySelector("input[type='text']");
    const text = input.value.trim();

    if (!text) return;

    tasks.push({
        text: text,
        done: false
    });

    input.value = "";

    saveTasks();
    renderTasks();
    updateProgress();

}

// Toggle complete
function toggleTask(index) {

    tasks[index].done = !tasks[index].done;

    saveTasks();
    renderTasks();
    updateProgress();

}

// Delete task
function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
    updateProgress();

}

// Render tasks
function renderTasks() {

    const list = document.getElementById("taskList");

    if (!list) return;

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.padding = "8px";
        li.style.marginTop = "6px";
        li.style.background = "#1e293b";
        li.style.borderRadius = "8px";

        li.innerHTML = `
            <span 
                onclick="toggleTask(${index})"
                style="cursor:pointer; text-decoration:${task.done ? "line-through" : "none"};">
                ${task.text}
            </span>

            <button onclick="deleteTask(${index})"
                style="background:red;color:white;border:none;padding:4px 8px;border-radius:6px;">
                X
            </button>
        `;

        list.appendChild(li);

    });

}

// Progress bar
function updateProgress() {

    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;

    const percent = total === 0 ? 0 : (done / total) * 100;

    const bar = document.getElementById("progressBar");

    if (bar) {
        bar.style.width = percent + "%";
    }

}

// Init
document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
});
