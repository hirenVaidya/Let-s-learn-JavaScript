
let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (title === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(task);
    input.value = "";
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.textContent = task.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => deleteTask(task.id);

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    displayTasks();
}


function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        displayTasks();
    }
}


const studentName = "Hiren";
let marks = 85;
let isPassed = true;
let grade = null;

console.log(typeof studentName);
console.log(typeof marks);
console.log(typeof isPassed);


let subjects = ["JavaScript", "React", "Node.js"];

subjects.push("MongoDB");
subjects.pop();
subjects.unshift("HTML");
subjects.shift();

console.log(subjects.includes("React"));