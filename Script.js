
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


const student = {
    name: "Hiren",
    age: 25,
    marks: 85
};

student.city = "Mumbai";
student.marks = 90;

delete student.age;

console.log(student);


function checkResult(marks) {
    if (marks >= 75) return "Distinction";
    else if (marks >= 40) return "Pass";
    else return "Fail";
}

console.log(checkResult(85));


const students = ["Hiren", "Rahul", "Amit"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

for (const name of students) {
    console.log(name);
}


const marks = [70, 80, 90, 60];

const updatedMarks = marks.map(mark => mark + 5);

console.log(updatedMarks);



const marks = [35, 80, 45, 90, 20];

const passedStudents = marks.filter(mark => mark >= 40);

console.log(passedStudents);


const marks = [70, 80, 90, 60];

const total = marks.reduce((sum, mark) => {
    return sum + mark;
}, 0);

const average = total / marks.length;

console.log(average);


const students = [
    { id: 1, name: "Hiren", marks: 85 },
    { id: 2, name: "Rahul", marks: 35 }
];

console.log(students.find(s => s.id === 1));
console.log(students.findIndex(s => s.id === 2));
console.log(students.some(s => s.marks < 40));

function calculateTotal(a, b) {
    return a + b;
}

const calculateAverage = (a, b) => (a + b) / 2;

console.log(calculateTotal(80, 90));
console.log(calculateAverage(80, 90));


const student = {
    name: "Hiren",
    marks: 85,
    city: "Mumbai"
};

const { name, marks, city } = student;

const subjects = ["HTML", "CSS", "JavaScript"];
const [first, second, third] = subjects;

console.log(name, marks, city);
console.log(first, second, third);


const firstBatch = ["Hiren", "Rahul"];
const secondBatch = ["Amit", "Jay"];

const allStudents = [...firstBatch, ...secondBatch];

function calculateTotal(...marks) {
    return marks.reduce((sum, mark) => sum + mark, 0);
}

console.log(allStudents);
console.log(calculateTotal(70, 80, 90));


function displayStudent(name) {
    const div = document.createElement("div");

    div.textContent = `Student: ${name}`;

    document.body.appendChild(div);
}

displayStudent("Hiren");


const button = document.createElement("button");

button.textContent = "Show Message";

button.addEventListener("click", () => {
    alert("JavaScript event executed!");
});

document.body.appendChild(button);


async function getStudents() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

getStudents();