
// Get HTML elements
let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const clearButton = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter");

let currentFilter = "all";

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks to LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggleButton = document.createElement("button");
        toggleButton.textContent = task.done ? "Undo" : "Done";
        toggleButton.dataset.action = "toggle";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        li.append(label, toggleButton, deleteButton);
        list.append(li);
    });

    // Update remaining task count
    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete tasks using event delegation
list.addEventListener("click", function(event) {
    const action = event.target.dataset.action;

    if (!action) {
        return;
    }

    const li = event.target.closest("li");

    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        render();
    });
});

// Clear completed tasks
clearButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Display saved tasks when page opens
render();
