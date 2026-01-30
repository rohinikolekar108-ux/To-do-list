const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const task = {
        text: text,
        completed: false
    };

    saveTask(task);
    renderTask(task);
    taskInput.value = "";
}

function renderTask(task) {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <div class="actions">
            <button class="complete-btn" onclick="toggleTask(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">🗑</button>
        </div>
    `;
    taskList.appendChild(li);
}

function toggleTask(btn) {
    const li = btn.closest("li");
    li.classList.toggle("completed");
    updateStorage();
}

function deleteTask(btn) {
    btn.closest("li").remove();
    updateStorage();
}

function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(renderTask);
}

function updateStorage() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.querySelector(".task-text").innerText,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
