// Task 4: Classes, OOP and DOM

class Task {
    constructor(id, text) {
        this.id = id;
        this.text = text;
        this.done = false;
    }

    toggle() {
        this.done = !this.done;
    }
}

class TodoList {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    add(text) {
        const trimmedText = text.trim();

        if (trimmedText === "") {
            return null;
        }

        const task = new Task(this.nextId, trimmedText);
        this.tasks.push(task);
        this.nextId++;

        return task;
    }

    remove(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    getActive() {
        return this.tasks.filter(task => task.done === false);
    }

    getAll() {
        return this.tasks;
    }

    findById(id) {
        return this.tasks.find(task => task.id === id);
    }
}

const todoList = new TodoList();

const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const activeInfo = document.querySelector("#activeInfo");

function renderTasks() {
    taskList.innerHTML = "";

    const tasks = todoList.getAll();

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                Поки що немає завдань. Додайте перше завдання 👌
            </div>
        `;
    } else {
        tasks.forEach(task => {
            const li = document.createElement("li");

            li.className = `task-item ${task.done ? "done" : ""}`;
            li.dataset.id = task.id;

            li.innerHTML = `
                <div class="task-left" data-action="toggle">
                    <div class="status-dot"></div>
                    <span class="task-text">${task.text}</span>
                </div>

                <button class="remove-btn" data-action="remove">
                    Видалити
                </button>
            `;

            taskList.appendChild(li);
        });
    }

    activeInfo.textContent = `Активних: ${todoList.getActive().length}`;
}

function addTask() {
    const addedTask = todoList.add(taskInput.value);

    if (addedTask) {
        taskInput.value = "";
        renderTasks();
    }
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation
taskList.addEventListener("click", event => {
    const actionElement = event.target.closest("[data-action]");
    const taskElement = event.target.closest(".task-item");

    if (!actionElement || !taskElement) {
        return;
    }

    const taskId = Number(taskElement.dataset.id);
    const action = actionElement.dataset.action;

    if (action === "remove") {
        todoList.remove(taskId);
        renderTasks();
        return;
    }

    if (action === "toggle") {
        const task = todoList.findById(taskId);

        if (task) {
            task.toggle();
            renderTasks();
        }
    }
});

renderTasks();