let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {

        if (filter === "active" && task.completed) return;
        if (filter === "completed" && !task.completed) return;

        let li = document.createElement("li");

        li.innerHTML =
            `<input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
            ${task.text}
            <button onclick="deleteTask(${index})">Delete</button>`;

        list.appendChild(li);
    });
}
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function showAll() {
    filter = "all";
    displayTasks();
}

function showActive() {
    filter = "active";
    displayTasks();
}

function showCompleted() {
    filter = "completed";
    displayTasks();
}

displayTasks();