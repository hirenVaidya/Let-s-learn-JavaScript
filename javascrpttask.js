
let tasks = [];

function addTask(title) {
    if (!title || title.trim() === "") {
        console.log("Task title is required");
        return;
    }

    const task = {
        id: Date.now(),
        title: title.trim(),
        completed: false,
        createdAt: new Date()
    };

    tasks.push(task);
    console.log("Task added:", task.title);
}

function showTasks() {
    if (tasks.length === 0) {
        console.log("No tasks available");
        return;
    }

    tasks.forEach(task => {
        console.log(
            `${task.id} | ${task.title} | ${task.completed ? "Done" : "Pending"}`
        );
    });
}

function completeTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) {
        console.log("Task not found");
        return;
    }

    task.completed = true;
    console.log("Task completed:", task.title);
}

function deleteTask(id) {
    const index = tasks.findIndex(item => item.id === id);

    if (index === -1) {
        console.log("Task not found");
        return;
    }

    tasks.splice(index, 1);
    console.log("Task deleted");
}

function getPendingTasks() {
    return tasks.filter(task => !task.completed);
}

function getCompletedTasks() {
    return tasks.filter(task => task.completed);
}

function getTaskCount() {
    return tasks.length;
}

addTask("Learn JavaScript");
addTask("Practice React");
showTasks();


task.priority = "High";
task.description = "Complete daily learning goals";
task.dueDate = new Date("2026-12-25");

function searchTask(keyword) {
    return tasks.filter(task =>
        task.title.toLowerCase().includes(keyword.toLowerCase())
    );
}

function showPendingTasks() {
    console.log(tasks.filter(task => !task.completed));
}


function showCompletedTasks() {
    console.log(tasks.filter(task => task.completed));
}


function editTask(id, newTitle) {
    const task = tasks.find(task => task.id === id);
    if (task) task.title = newTitle;
}

function countCompletedTasks() {
    return tasks.filter(task => task.completed).length;
}


function countCompletedTasks() {
    return tasks.filter(task => task.completed).length;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
}

function sortTasks() {
    return [...tasks].sort((a, b) =>
        a.title.localeCompare(b.title)
    );
}

function completionPercentage() {
    if (!tasks.length) return 0;

    return Math.round(
        (countCompletedTasks() / tasks.length) * 100
    );
}

function deleteCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
}


function exportTasks() {
    return JSON.stringify(tasks, null, 2);
}


function isValidTask(title) {
    return typeof title === "string" &&
        title.trim().length >= 3;
}


let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

let evenSum = 0;
let oddSum = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenSum += numbers[i];
    } else {
        oddSum += numbers[i];
    }
}

console.log("Even Sum:", evenSum);
console.log("Odd Sum:", oddSum);


let arr1 = [10, 20, 30, 40];
let arr2 = [30, 40, 50, 60];

let common = [];

for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            common.push(arr1[i]);
            break;
        }
    }
}

console.log(common);


let numbers13 = [50, 20, 40, 10, 30];

for (let i = 0; i < numbers13.length; i++) {
    for (let j = 0; j < numbers13.length - i - 1; j++) {
        if (numbers13[j] > numbers13[j + 1]) {
            let temp = numbers13[j];
            numbers13[j] = numbers13[j + 1];
            numbers13[j + 1] = temp;
        }
    }
}

console.log(numbers);

let numbers = [10, 50, 30, 80, 60];

let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        secondLargest = largest;
        largest = numbers[i];
    } else if (
        numbers[i] > secondLargest &&
        numbers[i] !== largest
    ) {
        secondLargest = numbers[i];
    }
}

console.log("Second Largest:", secondLargest);


let numbers = [10, 20, 10, 30, 20, 40];
let unique = [];

for (let i = 0; i < numbers.length; i++) {
    if (!unique.includes(numbers[i])) {
        unique.push(numbers[i]);
    }
}

console.log(unique);


let numbers = [10, 20, 30, 40, 50];
let search = 30;
let found = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === search) {
        found = true;
        break;
    }
}

console.log(found ? "Element Found" : "Not Found");


let fruits = ["Apple", "Banana", "Mango", "Orange"];
let count = 0;

for (let i = 0; i < fruits.length; i++) {
    count++;
}

console.log("Total elements:", count);


let numbers = [10, 20, 30, 40, 50];
let reversed = [];

for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
}

console.log(reversed);