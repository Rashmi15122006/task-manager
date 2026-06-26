

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

    const title = document.getElementById("taskInput").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const date = document.getElementById("taskDate").value;
    const priority = document.getElementById("priority").value;

    if (title === "") {
        alert("Please enter a task name.");
        return;
    }

    tasks.push({
        title,
        description,
        date,
        priority,
        completed: false
    });

    saveTasks();

   console.log("Total:", tasks.length);
console.log("Completed:", completedCount);
console.log("Pending:", tasks.length - completedCount);

document.getElementById("totalTasks").innerText = tasks.length;
document.getElementById("completedTasks").innerText = completedCount;
document.getElementById("pendingTasks").innerText =
tasks.length - completedCount;
    displayTasks();
}

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {

        if (task.completed) completedCount++;

        taskList.innerHTML += `

        <div class="task">

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p><strong>📅 Due Date:</strong> ${task.date || "Not Set"}</p>

            <span class="priority">⭐ ${task.priority}</span>

            <p style="margin-top:15px;">
                ${task.completed ? "✅ Completed" : "⏳ Pending"}
            </p>

            <div class="actions">

                <button class="complete-btn"
                    onclick="completeTask(${index})">
                    Complete
                </button>

                <button class="edit-btn"
                    onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>

        </div>

        `;
    });

    document.getElementById("totalTasks").innerText = tasks.length;
    document.getElementById("completedTasks").innerText = completedCount;
    document.getElementById("pendingTasks").innerText =
        tasks.length - completedCount;
}

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();

        displayTasks();
    }
}

function editTask(index) {

    document.getElementById("taskInput").value = tasks[index].title;

    document.getElementById("taskDescription").value =
        tasks[index].description;

    document.getElementById("taskDate").value =
        tasks[index].date;

    document.getElementById("priority").value =
        tasks[index].priority;

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}

function searchTask() {

    const search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const cards = document.querySelectorAll(".task");

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}