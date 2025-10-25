document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.getElementById("new-task");
    const priorityInput = document.getElementById("task-priority");
    const dateInput = document.getElementById("task-date");
    const timeInput = document.getElementById("task-time");
    const categoryInput = document.getElementById("task-category");
    const addTaskBtn = document.getElementById("add-task");
    const taskList = document.getElementById("task-list");
    const searchBar = document.getElementById("search-bar");
    const progressBar = document.getElementById("progress-bar");
    const toggleDarkModeBtn = document.getElementById("toggle-dark-mode");

    let tasks = [];

    function updateProgress() {
        let completedTasks = tasks.filter(task => task.completed).length;
        let percentage = (completedTasks / tasks.length) * 100 || 0;
        progressBar.style.width = percentage + "%";
    }

    function renderTasks(filteredTasks = tasks) {
        taskList.innerHTML = "";
        filteredTasks.forEach((task, index) => {
            let row = document.createElement("tr");
            row.innerHTML = `
                <td class="${task.completed ? 'completed' : ''}">${task.name}</td>
                <td>${task.priority}</td>
                <td>${task.date}</td>
                <td>${task.time}</td>
                <td>${task.category}</td>
                <td>${task.completed ? "Completed" : "Pending"}</td>
                <td>
                    <button class="complete-btn" data-index="${index}">${task.completed ? "Undo" : "Complete"}</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </td>
            `;
            taskList.appendChild(row);
        });
        addTaskEventListeners();
        updateProgress();
    }

    function addTask() {
        const newTask = {
            name: taskInput.value.trim(),
            priority: priorityInput.value,
            date: dateInput.value,
            time: timeInput.value,
            category: categoryInput.value.trim(),
            completed: false
        };

        if (!newTask.name) return alert("Task name cannot be empty!");
        if (!newTask.date) return alert("Please select a due date!");

        tasks.push(newTask);
        renderTasks();
        taskInput.value = "";
        dateInput.value = "";
        timeInput.value = "";
        categoryInput.value = "";
    }

    function toggleTask(index) {
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        renderTasks();
    }

    function filterTasks(filter) {
        let filteredTasks = tasks;

        if (filter === "completed") {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (filter === "pending") {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (["low", "medium", "high"].includes(filter)) {
            filteredTasks = tasks.filter(task => task.priority === filter);
        }

        renderTasks(filteredTasks);
    }

    function sortTasks(criteria) {
        if (criteria === "priority") {
            tasks.sort((a, b) => {
                const priorityOrder = { "low": 1, "medium": 2, "high": 3 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            });
        } else if (criteria === "date") {
            tasks.sort((a, b) => new Date(a.date) - new Date(b.date));
        }
        renderTasks();
    }

    function searchTasks() {
        const query = searchBar.value.toLowerCase();
        const filteredTasks = tasks.filter(task => task.name.toLowerCase().includes(query));
        renderTasks(filteredTasks);
    }

    function toggleDarkMode() {
        document.body.classList.toggle("dark-mode");
    }

    function addTaskEventListeners() {
        document.querySelectorAll(".complete-btn").forEach(button => {
            button.addEventListener("click", function () {
                let index = parseInt(this.dataset.index);
                toggleTask(index);
            });
        });

        document.querySelectorAll(".delete-btn").forEach(button => {
            button.addEventListener("click", function () {
                let index = parseInt(this.dataset.index);
                deleteTask(index);
            });
        });
    }

    addTaskBtn.addEventListener("click", addTask);
    toggleDarkModeBtn.addEventListener("click", toggleDarkMode);
    searchBar.addEventListener("input", searchTasks);

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => filterTasks(btn.dataset.filter));
    });

    document.querySelectorAll(".sort-btn").forEach(btn => {
        btn.addEventListener("click", () => sortTasks(btn.dataset.sort));
    });

});
