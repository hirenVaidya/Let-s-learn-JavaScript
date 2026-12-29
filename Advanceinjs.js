//1. Debounce Function – Performance Optimization
function debounce(callback, delay = 500) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

const searchAPI = debounce((query) => {
    console.log("Searching for:", query);
}, 500);

searchAPI("JavaScript");
searchAPI("Advanced JavaScript");
searchAPI("React Developer");


//2. Deep Clone – Object Handling


function deepClone(value, visited = new WeakMap()) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (visited.has(value)) {
        return visited.get(value);
    }

    const clone = Array.isArray(value)
        ? []
        : Object.create(Object.getPrototypeOf(value));

    visited.set(value, clone);

    Reflect.ownKeys(value).forEach(key => {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);

        if (descriptor && "value" in descriptor) {
            descriptor.value = deepClone(descriptor.value, visited);
        }

        Object.defineProperty(clone, key, descriptor);
    });

    return clone;
}

const original = {
    name: "Hiren",
    skills: {
        frontend: ["JavaScript", "React"],
        backend: [".NET", "Node.js"]
    }
};

const copied = deepClone(original);

copied.skills.frontend.push("Next.js");

console.log(original.skills.frontend);
console.log(copied.skills.frontend);


//3. Promise.all Polyfill


function customPromiseAll(promises) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completed = 0;

        if (promises.length === 0) {
            resolve([]);
            return;
        }

        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(result => {
                    results[index] = result;
                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(reject);
        });
    });
}

const tasks = [
    Promise.resolve("User Data"),
    Promise.resolve("Product Data"),
    Promise.resolve("Order Data")
];

customPromiseAll(tasks)
    .then(console.log)
    .catch(console.error);

//4. Retry API Request – Error Handling


async function fetchWithRetry(url, retries = 3, delay = 1000) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return await response.json();

        } catch (error) {
            console.log(`Attempt ${attempt} failed`);

            if (attempt === retries) {
                throw error;
            }

            await new Promise(resolve =>
                setTimeout(resolve, delay * attempt)
            );
        }
    }
}

fetchWithRetry("https://jsonplaceholder.typicode.com/users")
    .then(console.log)
    .catch(console.error);


    //5. Event Emitter – Observer Design Pattern


class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    on(event, callback) {
        if (!this.events.has(event)) {
            this.events.set(event, new Set());
        }

        this.events.get(event).add(callback);
    }

    off(event, callback) {
        this.events.get(event)?.delete(callback);
    }

    emit(event, ...args) {
        this.events.get(event)?.forEach(callback => {
            callback(...args);
        });
    }

    once(event, callback) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            callback(...args);
        };

        this.on(event, wrapper);
    }
}

const emitter = new EventEmitter();

emitter.on("login", user => {
    console.log(`${user} logged in successfully`);
});

emitter.emit("login", "Hiren");

//6. LRU Cache – Data Structures

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        const value = this.cache.get(key);

        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        if (this.cache.size > this.capacity) {
            const oldestKey = this.cache.keys().next().value;
            this.cache.delete(oldestKey);
        }
    }
}

const cache = new LRUCache(3);

cache.put("user", "Hiren");
cache.put("role", "Developer");
cache.put("skill", "JavaScript");

console.log(cache.get("user"));

cache.put("company", "Tech Company");

console.log(cache.get("role")); // -1


//7. Rate Limiter – API Request Control

function rateLimiter(callback, limit, interval) {
    let calls = [];

    return function (...args) {
        const now = Date.now();

        calls = calls.filter(
            timestamp => now - timestamp < interval
        );

        if (calls.length >= limit) {
            console.log("Rate limit exceeded");
            return;
        }

        calls.push(now);

        return callback.apply(this, args);
    };
}

const apiRequest = rateLimiter(
    () => console.log("API request successful"),
    3,
    5000
);

apiRequest();
apiRequest();
apiRequest();
apiRequest();

//8. Flatten Nested Array – Recursion

function flattenArray(arr) {
    return arr.reduce((result, item) => {
        if (Array.isArray(item)) {
            result.push(...flattenArray(item));
        } else {
            result.push(item);
        }

        return result;
    }, []);
}

const numbers = [
    1,
    [2, 3],
    [4, [5, 6]],
    [7, [8, [9]]]
];

console.log(flattenArray(numbers));

// Output:
// [1,2,3,4,5,6,7,8,9]


//9. Async Queue – Concurrency Management

async function asyncQueue(tasks, concurrency = 2) {
    const results = new Array(tasks.length);
    let index = 0;

    async function worker() {
        while (true) {
            const currentIndex = index++;

            if (currentIndex >= tasks.length) {
                break;
            }

            results[currentIndex] =
                await tasks[currentIndex]();
        }
    }

    const workers = Array.from(
        { length: Math.min(concurrency, tasks.length) },
        () => worker()
    );

    await Promise.all(workers);

    return results;
}

const createTask = (id) => async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Task ${id} completed`);
    return id;
};

const tasks = [
    createTask(1),
    createTask(2),
    createTask(3),
    createTask(4),
    createTask(5)
];

asyncQueue(tasks, 2).then(console.log);

//10. Memoization – Optimize Function Performance

function memoize(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            console.log("Fetching from cache");
            return cache.get(key);
        }

        console.log("Calculating result");

        const result = fn.apply(this, args);

        cache.set(key, result);

        return result;
    };
}

function multiply(a, b) {
    return a * b;
}

const optimizedMultiply = memoize(multiply);

console.log(optimizedMultiply(10, 20));
console.log(optimizedMultiply(10, 20));
console.log(optimizedMultiply(5, 10));

//11. Throttle Function – Performance Optimization

function throttle(callback, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;
            return callback.apply(this, args);
        }
    };
}

const handleScroll = throttle(() => {
    console.log("Scroll event executed");
}, 1000);

window.addEventListener("scroll", handleScroll);

//12. Custom Array Map – Polyfill


Array.prototype.myMap = function (callback, thisArg) {
    if (this == null) {
        throw new TypeError("Array cannot be null");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const array = Object(this);
    const length = array.length >>> 0;
    const result = new Array(length);

    for (let i = 0; i < length; i++) {
        if (i in array) {
            result[i] = callback.call(
                thisArg,
                array[i],
                i,
                array
            );
        }
    }

    return result;
};

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.myMap(num => num * 2);

console.log(doubled);

// Output: [2, 4, 6, 8, 10]

//13. Singleton Design Pattern

class DatabaseConnection {
    static instance;

    constructor() {
        if (DatabaseConnection.instance) {
            return DatabaseConnection.instance;
        }

        this.connection = "Database Connected";

        DatabaseConnection.instance = this;
    }

    getConnection() {
        return this.connection;
    }
}

const db1 = new DatabaseConnection();
const db2 = new DatabaseConnection();

console.log(db1.getConnection());
console.log(db1 === db2);

// Output:
// Database Connected
// true

//14. Parallel API Requests with Async/Await


async function fetchDashboardData() {
    try {
        const [users, posts, comments] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users"),
            fetch("https://jsonplaceholder.typicode.com/posts"),
            fetch("https://jsonplaceholder.typicode.com/comments")
        ]);

        if (!users.ok || !posts.ok || !comments.ok) {
            throw new Error("One or more API requests failed");
        }

        const data = await Promise.all([
            users.json(),
            posts.json(),
            comments.json()
        ]);

        const [userData, postData, commentData] = data;

        console.log({
            users: userData,
            posts: postData,
            comments: commentData
        });

    } catch (error) {
        console.error("Dashboard Error:", error.message);
    }
}

fetchDashboardData();
//15. Custom Pub/Sub System – Event-Driven Architecture


class PubSub {
    constructor() {
        this.subscribers = {};
    }

    subscribe(event, callback) {
        if (!this.subscribers[event]) {
            this.subscribers[event] = new Set();
        }

        this.subscribers[event].add(callback);

        return () => {
            this.unsubscribe(event, callback);
        };
    }

    unsubscribe(event, callback) {
        this.subscribers[event]?.delete(callback);
    }

    publish(event, data) {
        this.subscribers[event]?.forEach(callback => {
            callback(data);
        });
    }
}

const pubsub = new PubSub();

const unsubscribe = pubsub.subscribe("orderPlaced", order => {
    console.log("New order received:", order);
});

pubsub.publish("orderPlaced", {
    id: 101,
    product: "Laptop",
    amount: 55000
});

unsubscribe();

//16. Custom Promise.race() – Promise Handling

function customPromiseRace(promises) {
    return new Promise((resolve, reject) => {
        for (const promise of promises) {
            Promise.resolve(promise).then(resolve, reject);
        }
    });
}

const task1 = new Promise(resolve =>
    setTimeout(() => resolve("Task 1 completed"), 3000)
);

const task2 = new Promise(resolve =>
    setTimeout(() => resolve("Task 2 completed"), 1000)
);

const task3 = new Promise(resolve =>
    setTimeout(() => resolve("Task 3 completed"), 2000)
);

customPromiseRace([task1, task2, task3])
    .then(console.log)
    .catch(console.error);

// Output: Task 2 completed


//17. Binary Search – Algorithm Optimization


function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

const numbers = [10, 20, 30, 40, 50, 60, 70];

console.log(binarySearch(numbers, 50));
// Output: 4

console.log(binarySearch(numbers, 90));
// Output: 

//18. JavaScript Proxy and Reflect


const user = {
    name: "Hiren",
    age: 25
};

const userProxy = new Proxy(user, {
    get(target, property, receiver) {
        console.log(`Accessing property: ${property}`);

        return Reflect.get(target, property, receiver);
    },

    set(target, property, value, receiver) {
        if (property === "age" && value < 0) {
            throw new Error("Age cannot be negative");
        }

        console.log(`Updating ${property}`);

        return Reflect.set(target, property, value, receiver);
    },

    deleteProperty(target, property) {
        console.log(`Deleting ${property}`);

        return Reflect.deleteProperty(target, property);
    }
});

console.log(userProxy.name);

userProxy.age = 26;

delete userProxy.name;

console.log(userProxy);

//19. Generator Functions – Lazy Execution


function* generateSequence(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;
    }
}

const sequence = generateSequence(1, 5);

console.log(sequence.next());
console.log(sequence.next());
console.log(sequence.next());

for (const number of generateSequence(10, 15)) {
    console.log(number);
}

// Output:
// { value: 1, done: false }
// { value: 2, done: false }
// { value: 3, done: false }
// 10, 11, 12, 13, 14, 15


//20. Dependency Injection – Software Architecture


class EmailService {
    sendEmail(email, message) {
        console.log(`Email sent to ${email}`);
        console.log(`Message: ${message}`);
    }
}

class NotificationService {
    constructor(emailService) {
        this.emailService = emailService;
    }

    notifyUser(user) {
        this.emailService.sendEmail(
            user.email,
            "Welcome to our application!"
        );
    }
}

// Inject dependency
const emailService = new EmailService();

const notificationService =
    new NotificationService(emailService);

// Execute
notificationService.notifyUser({
    name: "Hiren",
    email: "hiren@example.com"
});

//21. Custom Promise.allSettled() – Async Programming


function customAllSettled(promises) {
    return Promise.all(
        promises.map(promise =>
            Promise.resolve(promise)
                .then(value => ({
                    status: "fulfilled",
                    value
                }))
                .catch(reason => ({
                    status: "rejected",
                    reason
                }))
        )
    );
}

const tasks = [
    Promise.resolve("User fetched"),
    Promise.reject("API failed"),
    Promise.resolve("Products fetched")
];

customAllSettled(tasks).then(results => {
    console.log(results);
});


//22. Custom Deep Freeze – Object Immutability


function deepFreeze(object, visited = new WeakSet()) {
    if (
        object === null ||
        typeof object !== "object" ||
        visited.has(object)
    ) {
        return object;
    }

    visited.add(object);

    Object.values(object).forEach(value => {
        deepFreeze(value, visited);
    });

    return Object.freeze(object);
}

const user = {
    name: "Hiren",
    profile: {
        skills: ["JavaScript", "React"],
        experience: 2
    }
};

deepFreeze(user);

console.log(Object.isFrozen(user));
console.log(Object.isFrozen(user.profile));

// Nested objects are frozen too.

//23. Custom GroupBy – Data Transformation


function groupBy(array, key) {
    return array.reduce((result, item) => {
        const group = item[key];

        if (!result[group]) {
            result[group] = [];
        }

        result[group].push(item);

        return result;
    }, Object.create(null));
}

const employees = [
    { name: "Hiren", department: "IT" },
    { name: "Rahul", department: "HR" },
    { name: "Amit", department: "IT" },
    { name: "Priya", department: "Finance" },
    { name: "Neha", department: "HR" }
];

const groupedEmployees = groupBy(
    employees,
    "department"
);

console.log(groupedEmployees);


//24. Custom Sleep Function – Async/Await


function sleep(milliseconds, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new Error("Operation cancelled"));
            return;
        }

        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
        }, milliseconds);

        function onAbort() {
            clearTimeout(timer);
            reject(new Error("Operation cancelled"));
        }

        signal?.addEventListener("abort", onAbort, {
            once: true
        });
    });
}

async function executeTasks() {
    console.log("Task started");

    await sleep(2000);

    console.log("Task completed after 2 seconds");
}

executeTasks();


//25. Custom Linked List – Data Structures


class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    append(value) {
        const newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.size++;
    }

    find(value) {
        let current = this.head;

        while (current) {
            if (current.value === value) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    remove(value) {
        if (!this.head) return false;

        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let current = this.head;

        while (current.next) {
            if (current.next.value === value) {
                current.next = current.next.next;
                this.size--;
                return true;
            }

            current = current.next;
        }

        return false;
    }

    display() {
        const result = [];
        let current = this.head;

        while (current) {
            result.push(current.value);
            current = current.next;
        }

        console.log(result.join(" -> "));
    }
}

const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);
list.append(40);

list.display();
// 10 -> 20 -> 30 -> 40

list.remove(20);

list.display();
// 10 -> 30 -> 40

console.log(list.find(30));
// true

//26. Custom Promise.any() – Promise Handling


function customPromiseAny(promises) {
    return new Promise((resolve, reject) => {
        const errors = [];
        let rejectedCount = 0;

        if (promises.length === 0) {
            reject(new AggregateError([], "All promises rejected"));
            return;
        }

        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(resolve)
                .catch(error => {
                    errors[index] = error;
                    rejectedCount++;

                    if (rejectedCount === promises.length) {
                        reject(
                            new AggregateError(
                                errors,
                                "All promises rejected"
                            )
                        );
                    }
                });
        });
    });
}

const tasks = [
    Promise.reject("Server 1 failed"),
    Promise.resolve("Server 2 connected"),
    Promise.resolve("Server 3 connected")
];

customPromiseAny(tasks)
    .then(console.log)
    .catch(console.error);

// Output: Server 2 connected


//27. Trie Data Structure – Autocomplete Search


class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let current = this.root;

        for (const char of word.toLowerCase()) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }

            current = current.children.get(char);
        }

        current.isEnd = true;
    }

    search(word) {
        let current = this.root;

        for (const char of word.toLowerCase()) {
            if (!current.children.has(char)) {
                return false;
            }

            current = current.children.get(char);
        }

        return current.isEnd;
    }

    startsWith(prefix) {
        let current = this.root;

        for (const char of prefix.toLowerCase()) {
            if (!current.children.has(char)) {
                return false;
            }

            current = current.children.get(char);
        }

        return true;
    }
}

const trie = new Trie();

trie.insert("javascript");
trie.insert("java");
trie.insert("python");

console.log(trie.search("java")); 
// true

console.log(trie.search("jav")); 
// false

console.log(trie.startsWith("jav")); 
// true


//28. Web Worker – Background Processing


if (window.Worker) {
    const worker = new Worker("worker.js");

    worker.postMessage(100000000);

    worker.onmessage = function (event) {
        console.log("Calculation result:", event.data);
        worker.terminate();
    };

    worker.onerror = function (error) {
        console.error("Worker error:", error.message);
    };
} else {
    console.log("Web Workers are not supported");
}

//29. AbortController – Cancel API Requests


async function fetchUserData() {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 5000);

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {
                signal: controller.signal
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();

        console.log("Users:", users);

    } catch (error) {
        if (error.name === "AbortError") {
            console.log("API request cancelled");
        } else {
            console.error(error);
        }
    } finally {
        clearTimeout(timeout);
    }
}

fetchUserData();


//30. Simplified Virtual DOM – Frontend Architecture


function createElement(type, props = {}, ...children) {
    return {
        type,
        props: props || {},
        children: children.flat()
    };
}

function render(vnode) {
    if (typeof vnode === "string" || typeof vnode === "number") {
        return document.createTextNode(String(vnode));
    }

    const element = document.createElement(vnode.type);

    Object.entries(vnode.props).forEach(([key, value]) => {
        if (key.startsWith("on") && typeof value === "function") {
            element.addEventListener(
                key.slice(2).toLowerCase(),
                value
            );
        } else if (key === "className") {
            element.className = value;
        } else if (key === "style" && typeof value === "object") {
            Object.assign(element.style, value);
        } else {
            element.setAttribute(key, value);
        }
    });

    vnode.children.forEach(child => {
        element.appendChild(render(child));
    });

    return element;
}

const app = createElement(
    "div",
    { className: "container" },
    createElement("h1", {}, "Advanced JavaScript"),
    createElement("p", {}, "Learning Virtual DOM"),
    createElement(
        "button",
        {
            onClick: () => alert("Button clicked!")
        },
        "Click Me"
    )
);

document.body.appendChild(render(app));


//31. Intersection Observer – Lazy Loading

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const image = entry.target;

            image.src = image.dataset.src;
            image.classList.add("loaded");

            observer.unobserve(image);
        }
    });
}, {
    root: null,
    threshold: 0.1
});

document.querySelectorAll("img[data-src]").forEach(image => {
    observer.observe(image);
});



//32. Mutation Observer – DOM Monitoring

const target = document.querySelector("#app");

const observer = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        console.log("Mutation type:", mutation.type);

        if (mutation.type === "childList") {
            console.log("DOM children changed");
        }

        if (mutation.type === "attributes") {
            console.log("Attribute changed:", mutation.attributeName);
        }
    });
});

observer.observe(target, {
    childList: true,
    attributes: true,
    subtree: true
});

// Stop observing when no longer needed:
// observer.disconnect();


//33. Web Storage Manager – LocalStorage and SessionStorage

class StorageManager {
    constructor(storage = localStorage) {
        this.storage = storage;
    }

    set(key, value, expirationMinutes = null) {
        const item = {
            value,
            expiry: expirationMinutes
                ? Date.now() + expirationMinutes * 60000
                : null
        };

        this.storage.setItem(key, JSON.stringify(item));
    }

    get(key) {
        const stored = this.storage.getItem(key);

        if (!stored) return null;

        try {
            const item = JSON.parse(stored);

            if (item.expiry && Date.now() > item.expiry) {
                this.remove(key);
                return null;
            }

            return item.value;
        } catch {
            return null;
        }
    }

    remove(key) {
        this.storage.removeItem(key);
    }

    clear() {
        this.storage.clear();
    }
}

const storage = new StorageManager();

storage.set("user", {
    name: "Hiren",
    role: "Developer"
}, 30);

console.log(storage.get("user"));

//34. Custom Event Delegation – Dynamic DOM


function delegate(parent, eventType, selector, callback) {
    parent.addEventListener(eventType, event => {
        const target = event.target.closest(selector);

        if (target && parent.contains(target)) {
            callback.call(target, event);
        }
    });
}

const container = document.querySelector("#container");

delegate(
    container,
    "click",
    ".delete-btn",
    function (event) {
        const item = this.closest(".item");

        if (item) {
            item.remove();
            console.log("Item deleted");
        }
    }
);

//35. Custom Deep Equality Checker


function deepEqual(a, b, visited = new WeakMap()) {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" ||
        typeof b !== "object" ||
        a === null ||
        b === null
    ) {
        return false;
    }

    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
        return false;
    }

    if (visited.get(a) === b) return true;

    visited.set(a, b);

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) return false;

    return keysA.every(key =>
        Object.hasOwn(b, key) &&
        deepEqual(a[key], b[key], visited)
    );
}

const obj1 = {
    name: "Hiren",
    skills: {
        frontend: ["JavaScript", "React"]
    }
};

const obj2 = {
    name: "Hiren",
    skills: {
        frontend: ["JavaScript", "React"]
    }
};

console.log(deepEqual(obj1, obj2));
// true

//36. Function Currying – Functional Programming


function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }

        return (...nextArgs) =>
            curried.apply(this, [...args, ...nextArgs]);
    };
}

function calculateTotal(a, b, c) {
    return a + b + c;
}

const curriedTotal = curry(calculateTotal);

console.log(curriedTotal(10)(20)(30));
// 60

console.log(curriedTotal(10, 20)(30));
// 60

console.log(curriedTotal(10)(20, 30));
// 60

//37. Function Composition – Reusable Logic


const compose = (...functions) => {
    return value => {
        return functions.reduceRight(
            (result, fn) => fn(result),
            value
        );
    };
};

const addFive = num => num + 5;

const multiplyByTwo = num => num * 2;

const subtractThree = num => num - 3;

const calculate = compose(
    subtractThree,
    multiplyByTwo,
    addFive
);

console.log(calculate(10));

// Execution:
// 10 + 5 = 15
// 15 * 2 = 30
// 30 - 3 = 27

//38. Graph Traversal – Breadth First Search (BFS)



function bfs(graph, start) {
    const visited = new Set([start]);
    const queue = [start];
    const result = [];

    let index = 0;

    while (index < queue.length) {
        const node = queue[index++];

        result.push(node);

        for (const neighbor of graph[node] || []) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }

    return result;
}

const graph = {
    A: ["B", "C"],
    B: ["D", "E"],
    C: ["F"],
    D: [],
    E: ["F"],
    F: []
};

console.log(bfs(graph, "A"));

// Output:
// ["A", "B", "C", "D", "E", "F"]



//39. Graph Traversal – Depth First Search (DFS)


function dfs(graph, start, visited = new Set()) {
    if (visited.has(start)) {
        return [];
    }

    visited.add(start);

    const result = [start];

    for (const neighbor of graph[start] || []) {
        result.push(...dfs(graph, neighbor, visited));
    }

    return result;
}

const graph = {
    A: ["B", "C"],
    B: ["D", "E"],
    C: ["F"],
    D: [],
    E: ["F"],
    F: []
};

console.log(dfs(graph, "A"));

// Output:
// ["A", "B", "D", "E", "F", "C"]


//40. Priority Queue – Heap Data Structure


class PriorityQueue {
    constructor() {
        this.items = [];
    }

    enqueue(value, priority) {
        this.items.push({ value, priority });

        this.items.sort(
            (a, b) => a.priority - b.priority
        );
    }

    dequeue() {
        return this.items.shift() || null;
    }

    peek() {
        return this.items[0] || null;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    display() {
        console.log(this.items);
    }
}

const queue = new PriorityQueue();

queue.enqueue("Low priority task", 3);
queue.enqueue("High priority task", 1);
queue.enqueue("Medium priority task", 2);

console.log(queue.dequeue());
// High priority task

console.log(queue.peek());
// Medium priority task

//41. BroadcastChannel API – Cross-Tab Communication


const channel = new BroadcastChannel("app_channel");

// Send message
function sendMessage(message) {
    channel.postMessage({
        type: "NOTIFICATION",
        message,
        timestamp: Date.now()
    });
}

// Receive message
channel.onmessage = event => {
    console.log("Received message:", event.data);

    if (event.data.type === "NOTIFICATION") {
        console.log(event.data.message);
    }
};

// Send a message
sendMessage("User logged in successfully");

// Close connection when finished
// channel.close();

//42. ResizeObserver – Responsive Element Monitoring


const box = document.querySelector("#responsive-box");

const resizeObserver = new ResizeObserver(entries => {
    for (const entry of entries) {
        const { width, height } = entry.contentRect;

        console.log("Element width:", width);
        console.log("Element height:", height);

        if (width < 400) {
            entry.target.classList.add("mobile-view");
        } else {
            entry.target.classList.remove("mobile-view");
        }
    }
});

resizeObserver.observe(box);

// Stop monitoring:
// resizeObserver.disconnect();


//43. Web Crypto API – Secure Data Hashing


async function generateHash(message) {
    const encoder = new TextEncoder();

    const data = encoder.encode(message);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        data
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    return hashHex;
}

async function execute() {
    const message = "Advanced JavaScript";

    const hash = await generateHash(message);

    console.log("Original:", message);
    console.log("SHA-256:", hash);
}

execute();

//44. WebSocket Client – Real-Time Communication



class WebSocketClient {
    constructor(url) {
        this.url = url;
        this.socket = null;
        this.reconnectAttempts = 0;
        this.maxRetries = 5;
        this.shouldReconnect = true;
    }

    connect() {
        this.socket = new WebSocket(this.url);

        this.socket.onopen = () => {
            console.log("WebSocket connected");

            this.reconnectAttempts = 0;
        };

        this.socket.onmessage = event => {
            console.log("Server message:", event.data);
        };

        this.socket.onerror = error => {
            console.error("WebSocket error:", error);
        };

        this.socket.onclose = () => {
            console.log("WebSocket disconnected");

            if (
                this.shouldReconnect &&
                this.reconnectAttempts < this.maxRetries
            ) {
                const delay = Math.min(
                    1000 * 2 ** this.reconnectAttempts,
                    10000
                );

                this.reconnectAttempts++;

                setTimeout(() => this.connect(), delay);
            }
        };
    }

    send(message) {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(message));
        } else {
            console.log("Connection is not ready");
        }
    }

    disconnect() {
        this.shouldReconnect = false;
        this.socket?.close();
    }
}

const client = new WebSocketClient(
    "wss://echo.websocket.events"
);

client.connect();

// Send after connection is established:
// client.send({ message: "Hello Server" });

// Disconnect:
// client.disconnect();

//45. IndexedDB – Browser Database Management


class Database {
    constructor(databaseName) {
        this.databaseName = databaseName;
        this.db = null;
    }

    async connect() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(
                this.databaseName,
                1
            );

            request.onupgradeneeded = event => {
                const db = event.target.result;

                if (!db.objectStoreNames.contains("users")) {
                    db.createObjectStore("users", {
                        keyPath: "id",
                        autoIncrement: true
                    });
                }
            };

            request.onsuccess = event => {
                this.db = event.target.result;
                resolve(this.db);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async addUser(user) {
        return this.execute("readwrite", store => {
            return store.add(user);
        });
    }

    async getUsers() {
        return this.execute("readonly", store => {
            return store.getAll();
        });
    }

    async deleteUser(id) {
        return this.execute("readwrite", store => {
            return store.delete(id);
        });
    }

    execute(mode, operation) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(
                "users",
                mode
            );

            const store = transaction.objectStore("users");
            const request = operation(store);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

async function initializeDatabase() {
    const database = new Database("DeveloperDB");

    await database.connect();

    await database.addUser({
        name: "Hiren",
        role: "JavaScript Developer"
    });

    const users = await database.getUsers();

    console.log("Stored users:", users);

    // await database.deleteUser(1);
}

initializeDatabase().catch(console.error);


//46. Custom HTTP Client – Axios Clone


class HttpClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
        this.interceptors = [];
    }

    addInterceptor(callback) {
        this.interceptors.push(callback);
    }

    async request(method, endpoint, data = null, options = {}) {
        let config = {
            method,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            ...options
        };

        for (const interceptor of this.interceptors) {
            config = await interceptor(config);
        }

        if (data !== null) {
            config.body = JSON.stringify(data);
        }

        const response = await fetch(
            `${this.baseURL}${endpoint}`,
            config
        );

        const result = await response.json().catch(() => null);

        if (!response.ok) {
            throw new Error(
                result?.message || `HTTP Error ${response.status}`
            );
        }

        return result;
    }

    get(url, options) {
        return this.request("GET", url, null, options);
    }

    post(url, data, options) {
        return this.request("POST", url, data, options);
    }

    put(url, data, options) {
        return this.request("PUT", url, data, options);
    }

    delete(url, options) {
        return this.request("DELETE", url, null, options);
    }
}

const api = new HttpClient(
    "https://jsonplaceholder.typicode.com"
);

api.addInterceptor(async config => {
    console.log("Request:", config.method);
    return config;
});

api.get("/users")
    .then(console.log)
    .catch(console.error);



//47. JavaScript State Management Library

function createStore(initialState) {
    let state = initialState;
    const listeners = new Set();

    function getState() {
        return state;
    }

    function setState(newState) {
        state = {
            ...state,
            ...newState
        };

        listeners.forEach(listener => listener(state));
    }

    function subscribe(listener) {
        listeners.add(listener);

        return () => listeners.delete(listener);
    }

    return {
        getState,
        setState,
        subscribe
    };
}

const store = createStore({
    user: "Hiren",
    count: 0,
    theme: "dark"
});

const unsubscribe = store.subscribe(state => {
    console.log("Updated state:", state);
});

store.setState({ count: 1 });
store.setState({ theme: "light" });

unsubscribe();


//48. File Upload Manager – Progress Tracking

function uploadFile(file, url) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const formData = new FormData();

        formData.append("file", file);

        xhr.open("POST", url);

        xhr.upload.onprogress = event => {
            if (event.lengthComputable) {
                const progress = (
                    event.loaded / event.total
                ) * 100;

                console.log(
                    `Upload Progress: ${progress.toFixed(2)}%`
                );
            }
        };

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                resolve(xhr.responseText);
            } else {
                reject(new Error(`Upload failed: ${xhr.status}`));
            }
        };

        xhr.onerror = () => reject(new Error("Network error"));

        xhr.onabort = () => reject(new Error("Upload cancelled"));

        xhr.send(formData);

        // Return the XHR instance to allow cancellation.
    });
}

const input = document.querySelector("#fileInput");

input.addEventListener("change", async event => {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const result = await uploadFile(
            file,
            "/api/upload"
        );

        console.log("Upload completed:", result);
    } catch (error) {
        console.error(error.message);
    }
});
//49. Custom Form Validation Engine


class FormValidator {
    constructor(form) {
        this.form = form;
        this.errors = {};
    }

    required(value) {
        return value.trim() !== "";
    }

    isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    minLength(value, length) {
        return value.length >= length;
    }

    validate() {
        this.errors = {};

        const name = this.form.querySelector("#name").value;
        const email = this.form.querySelector("#email").value;
        const password = this.form.querySelector("#password").value;

        if (!this.required(name)) {
            this.errors.name = "Name is required";
        }

        if (!this.isEmail(email)) {
            this.errors.email = "Invalid email address";
        }

        if (!this.minLength(password, 8)) {
            this.errors.password =
                "Password must contain at least 8 characters";
        }

        return {
            isValid: Object.keys(this.errors).length === 0,
            errors: this.errors
        };
    }
}

const form = document.querySelector("#registerForm");

form.addEventListener("submit", event => {
    event.preventDefault();

    const validator = new FormValidator(form);
    const result = validator.validate();

    if (result.isValid) {
        console.log("Form submitted successfully");
    } else {
        console.log("Validation errors:", result.errors);
    }
});


//50. JWT Authentication Client


class AuthManager {
    constructor(baseURL) {
        this.baseURL = baseURL;
        this.token = null;
    }

    async login(email, password) {
        const response = await fetch(
            `${this.baseURL}/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            }
        );

        if (!response.ok) {
            throw new Error("Login failed");
        }

        const data = await response.json();

        this.token = data.accessToken;

        return data.user;
    }

    async getProfile() {
        if (!this.token) {
            throw new Error("User is not authenticated");
        }

        const response = await fetch(
            `${this.baseURL}/profile`,
            {
                headers: {
                    Authorization: `Bearer ${this.token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to fetch profile");
        }

        return response.json();
    }

    logout() {
        this.token = null;
    }
}

const auth = new AuthManager("/api/auth");

// Example:
// await auth.login("user@example.com", "password");
// const profile = await auth.getProfile();
// auth.logout();


//51. Drag-and-Drop File Manager
//html index1.html code
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

let files = [];

function addFiles(newFiles) {
    files.push(...Array.from(newFiles));
    renderFiles();
}

function renderFiles() {
    fileList.innerHTML = "";

    files.forEach((file, index) => {
        const div = document.createElement("div");
        div.className = "file";

        const name = document.createElement("span");
        name.textContent =
            `${file.name} (${(file.size / 1024).toFixed(2)} KB) `;

        const button = document.createElement("button");
        button.textContent = "Remove";

        button.addEventListener("click", () => {
            files.splice(index, 1);
            renderFiles();
        });

        div.append(name, button);
        fileList.appendChild(div);
    });
}

fileInput.addEventListener("change", event => {
    addFiles(event.target.files);
    fileInput.value = "";
});

dropZone.addEventListener("dragover", event => {
    event.preventDefault();
});

dropZone.addEventListener("drop", event => {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
});


//52. Real-Time Notification System


class NotificationSystem {
    constructor(url) {
        this.url = url;
        this.socket = null;
    }

    connect() {
        this.socket = new WebSocket(this.url);

        this.socket.onopen = () => {
            console.log("Notification service connected");
        };

        this.socket.onmessage = event => {
            const notification = JSON.parse(event.data);
            this.showNotification(notification);
        };

        this.socket.onclose = () => {
            console.log("Connection closed");
        };

        this.socket.onerror = error => {
            console.error("WebSocket error:", error);
        };
    }

    showNotification(data) {
        console.log("New Notification:", data.message);

        if ("Notification" in window &&
            Notification.permission === "granted") {
            new Notification("New Notification", {
                body: data.message
            });
        }
    }

    async enableBrowserNotifications() {
        if ("Notification" in window) {
            await Notification.requestPermission();
        }
    }

    send(message) {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ message }));
        }
    }

    disconnect() {
        this.socket?.close();
    }
}

const notifications = new NotificationSystem(
    "ws://localhost:3000"
);

notifications.connect();

//53. Reusable JavaScript Router
//router.js

//54. Virtual Scrolling
//DOM optimization, large datasets, rendering performance.


class VirtualList {
    constructor(container, items, itemHeight = 40) {
        this.container = container;
        this.items = items;
        this.itemHeight = itemHeight;

        this.content = container.querySelector("#content");

        this.content.style.height =
            `${items.length * itemHeight}px`;

        this.container.addEventListener(
            "scroll",
            () => this.render()
        );

        this.render();
    }

    render() {
        const scrollTop = this.container.scrollTop;
        const visibleCount = Math.ceil(
            this.container.clientHeight / this.itemHeight
        );

        const start = Math.max(
            0,
            Math.floor(scrollTop / this.itemHeight) - 2
        );

        const end = Math.min(
            this.items.length,
            start + visibleCount + 4
        );

        const fragment = document.createDocumentFragment();

        for (let i = start; i < end; i++) {
            const div = document.createElement("div");

            div.className = "item";
            div.textContent = this.items[i];

            div.style.position = "absolute";
            div.style.top = `${i * this.itemHeight}px`;
            div.style.width = "100%";

            fragment.appendChild(div);
        }

        this.content.replaceChildren(fragment);
    }
}

const data = Array.from(
    { length: 10000 },
    (_, index) => `User ${index + 1}`
);

new VirtualList(
    document.getElementById("list"),
    data
);

//55. JavaScript Task Scheduler


class TaskScheduler {
    constructor(concurrency = 2) {
        this.concurrency = concurrency;
        this.running = 0;
        this.queue = [];
    }

    add(task) {
        return new Promise((resolve, reject) => {
            this.queue.push({
                task,
                resolve,
                reject
            });

            this.run();
        });
    }

    run() {
        while (
            this.running < this.concurrency &&
            this.queue.length > 0
        ) {
            const item = this.queue.shift();

            this.running++;

            Promise.resolve()
                .then(item.task)
                .then(item.resolve)
                .catch(item.reject)
                .finally(() => {
                    this.running--;
                    this.run();
                });
        }
    }
}

const scheduler = new TaskScheduler(2);

function createTask(id) {
    return async () => {
        console.log(`Task ${id} started`);

        await new Promise(resolve =>
            setTimeout(resolve, 2000)
        );

        console.log(`Task ${id} completed`);

        return `Result ${id}`;
    };
}

const tasks = [1, 2, 3, 4, 5].map(id =>
    scheduler.add(createTask(id))
);

Promise.all(tasks).then(console.log);

//56. Web Components Library

//58. Reusable API Caching Layer

class APICache {
    constructor(ttl = 60000) {
        this.cache = new Map();
        this.ttl = ttl;
    }

    async get(url) {
        const cached = this.cache.get(url);

        if (cached && Date.now() < cached.expiry) {
            console.log("Cache Hit:", url);
            return cached.data;
        }

        console.log("Cache Miss:", url);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        this.cache.set(url, {
            data,
            expiry: Date.now() + this.ttl
        });

        return data;
    }

    clear() {
        this.cache.clear();
    }

    remove(url) {
        this.cache.delete(url);
    }
}

const apiCache = new APICache(30000);

async function loadUsers() {
    try {
        const users = await apiCache.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        console.log(users);
    } catch (error) {
        console.error(error.message);
    }
}

loadUsers();
loadUsers();

//61. Execution context and hoisting

console.log("Start");

var name = "Hiren";

function greet() {
    var message = "Hello " + name;
    console.log(message);
}

greet();

function demonstrateHoisting() {
    console.log(age); // undefined
    var age = 25;

    console.log(city); // ReferenceError if accessed before initialization
    let city = "Mumbai";
}

demonstrateHoisting();


//62. Closures – private variables
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (amount <= 0) {
                throw new Error("Invalid deposit");
            }

            balance += amount;
            return balance;
        },

        withdraw(amount) {
            if (amount <= 0 || amount > balance) {
                throw new Error("Invalid withdrawal");
            }

            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(5000);

console.log(account.deposit(1000));
console.log(account.withdraw(2000));
console.log(account.getBalance());

// balance is private and cannot be accessed directly

//63. this, call, apply and bind

const employee = {
    firstName: "Hiren",
    lastName: "Vaidya"
};

function introduce(city, role) {
    console.log(
        `${this.firstName} ${this.lastName} works as ${role} in ${city}`
    );
}

// call: arguments passed individually
introduce.call(employee, "Mumbai", "Developer");

// apply: arguments passed as an array
introduce.apply(employee, ["Pune", "Software Engineer"]);

// bind: returns a new function
const employeeIntro = introduce.bind(employee, "Mumbai");

employeeIntro("Frontend Developer");

//64. Prototype and inheritance
function Person(name, age) {
    this.name = name;
    this.age = age;
}

Person.prototype.introduce = function () {
    return `My name is ${this.name} and I am ${this.age}`;
};

function Developer(name, age, language) {
    Person.call(this, name, age);
    this.language = language;
}

Developer.prototype = Object.create(Person.prototype);
Developer.prototype.constructor = Developer;

Developer.prototype.writeCode = function () {
    return `${this.name} is coding in ${this.language}`;
};

const developer = new Developer("Hiren", 25, "JavaScript");

console.log(developer.introduce());
console.log(developer.writeCode());

console.log(developer instanceof Person);
console.log(developer instanceof Developer);

//65. Currying and higher-order functions
function calculatePrice(price) {
    return function (tax) {
        return function (discount) {
            const taxAmount = price * tax / 100;
            const discountAmount = price * discount / 100;

            return price + taxAmount - discountAmount;
        };
    };
}

const productPrice = calculatePrice(1000);

const afterTax = productPrice(18);

const finalPrice = afterTax(10);

console.log("Final price:", finalPrice);

// Higher-order function
function applyOperation(a, b, operation) {
    return operation(a, b);
}

const addition = (a, b) => a + b;

console.log(applyOperation(10, 20, addition));

//66. Event loop and microtask queue
console.log("1. Synchronous start");

setTimeout(() => {
    console.log("4. setTimeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise microtask");
});

queueMicrotask(() => {
    console.log("Microtask from queueMicrotask");
});

console.log("2. Synchronous end");


//67. DOM event delegation
//refer html


//68. Browser storage – localStorage and sessionStorage
//refer html

//69. OOP – classes and encapsulation
class Employee {
    #salary;

    constructor(name, salary) {
        this.name = name;
        this.#salary = salary;
    }

    getSalary() {
        return this.#salary;
    }

    increaseSalary(amount) {
        if (amount <= 0) {
            throw new Error("Increase must be positive");
        }

        this.#salary += amount;
    }

    getDetails() {
        return `${this.name} earns ${this.#salary}`;
    }
}

class Developer extends Employee {
    constructor(name, salary, technology) {
        super(name, salary);
        this.technology = technology;
    }

    work() {
        return `${this.name} develops applications using ${this.technology}`;
    }
}

const developer = new Developer("Hiren", 30000, "JavaScript");

developer.increaseSalary(5000);

console.log(developer.getDetails());
console.log(developer.work());
console.log(developer.getSalary());

// console.log(developer.#salary); // SyntaxError

//70. Functional programming
const employees = [
    { name: "Hiren", salary: 30000, department: "IT" },
    { name: "Rahul", salary: 40000, department: "HR" },
    { name: "Priya", salary: 50000, department: "IT" },
    { name: "Amit", salary: 25000, department: "Finance" }
];

// Filter IT employees
const itEmployees = employees.filter(
    employee => employee.department === "IT"
);

// Increase salary without mutating original objects
const updatedEmployees = employees.map(employee => ({
    ...employee,
    salary: employee.salary * 1.10
}));

// Calculate total salary
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

// Pure function
const calculateBonus = (salary, percentage) =>
    salary * percentage / 100;

console.log(itEmployees);
console.log(updatedEmployees);
console.log("Total salary:", totalSalary);
console.log("Bonus:", calculateBonus(30000, 10));

console.log("Original data:", employees);

//71. Advanced error handling
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateUser(user) {
    if (!user.name || user.name.trim() === "") {
        throw new ValidationError("Name is required");
    }

    if (!user.email || !user.email.includes("@")) {
        throw new ValidationError("Valid email is required");
    }

    return true;
}

function registerUser(user) {
    try {
        validateUser(user);

        console.log("User registered successfully");
        return true;

    } catch (error) {
        if (error instanceof ValidationError) {
            console.error("Validation:", error.message);
        } else {
            console.error("Unexpected error:", error);
        }

        return false;

    } finally {
        console.log("Registration process completed");
    }
}

registerUser({
    name: "Hiren",
    email: "hiren@example.com"
});

registerUser({
    name: "",
    email: "invalid-email"
});

//72. JavaScript design patterns

// Singleton Pattern
class Database {
    static instance;

    constructor() {
        if (Database.instance) {
            return Database.instance;
        }

        this.connected = false;
        Database.instance = this;
    }

    connect() {
        this.connected = true;
        console.log("Database connected");
    }
}

const db1 = new Database();
const db2 = new Database();

db1.connect();

console.log(db1 === db2); // true

// Factory Pattern
class User {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
}

function createUser(name, role) {
    return new User(name, role);
}

const admin = createUser("Hiren", "Admin");
console.log(admin);

// Observer Pattern
class EventManager {
    constructor() {
        this.listeners = {};
    }

    subscribe(event, callback) {
        this.listeners[event] ??= [];
        this.listeners[event].push(callback);
    }

    publish(event, data) {
        (this.listeners[event] || []).forEach(callback => {
            callback(data);
        });
    }
}

const events = new EventManager();

events.subscribe("userRegistered", user => {
    console.log("Welcome:", user.name);
});

events.publish("userRegistered", { name: "Hiren" });

//73. Memory management
// WeakMap stores data associated with object keys
const userMetadata = new WeakMap();

let user = {
    id: 1,
    name: "Hiren"
};

userMetadata.set(user, {
    lastLogin: new Date(),
    role: "Developer"
});

console.log(userMetadata.get(user));

// WeakSet tracks objects without strongly retaining them
const activeUsers = new WeakSet();

activeUsers.add(user);

console.log(activeUsers.has(user));

// Remove references when no longer required
user = null;

// The garbage collector may eventually reclaim the original object.
// Garbage collection timing is not guaranteed.

//74. JavaScript security – XSS prevention
//refer html

//75. Build a mini JavaScript testing framework
const testResults = [];

function test(description, callback) {
    try {
        callback();

        testResults.push({
            description,
            status: "PASSED"
        });

    } catch (error) {
        testResults.push({
            description,
            status: "FAILED",
            error: error.message
        });
    }
}

function expect(actual) {
    return {
        toBe(expected) {
            if (!Object.is(actual, expected)) {
                throw new Error(
                    `Expected ${expected}, received ${actual}`
                );
            }
        },

        toEqual(expected) {
            const actualJSON = JSON.stringify(actual);
            const expectedJSON = JSON.stringify(expected);

            if (actualJSON !== expectedJSON) {
                throw new Error("Values are not equal");
            }
        },

        toBeTruthy() {
            if (!actual) {
                throw new Error("Expected a truthy value");
            }
        }
    };
}

// Functions to test
function add(a, b) {
    return a + b;
}

function getUser(name) {
    return {
        name,
        active: true
    };
}

// Test cases
test("Addition works correctly", () => {
    expect(add(10, 20)).toBe(30);
});

test("User object is created correctly", () => {
    expect(getUser("Hiren")).toEqual({
        name: "Hiren",
        active: true
    });
});

test("Boolean value is truthy", () => {
    expect(true).toBeTruthy();
});

// Test report
console.table(testResults);

const passed = testResults.filter(
    result => result.status === "PASSED"
).length;

const failed = testResults.length - passed;

console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

//82-web-security

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(express.json());

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"]
}));

let balance = 1000;
let csrfToken = "demo-token-change-this";

app.get("/api/balance", (req, res) => {
    res.json({ balance });
});

app.post("/api/transfer", (req, res) => {
    const token = req.get("X-CSRF-Token");

    if (token !== csrfToken) {
        return res.status(403).json({
            error: "Invalid CSRF token"
        });
    }

    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
        return res.status(400).json({
            error: "Invalid transfer amount"
        });
    }

    balance -= amount;

    res.json({
        message: "Transfer simulated",
        remainingBalance: balance
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});


//83. Data structures – Trie

class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let node = this.root;

        for (const char of word.toLowerCase()) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }

            node = node.children.get(char);
        }

        node.isEnd = true;
    }

    search(word) {
        const node = this.findNode(word);
        return node !== null && node.isEnd;
    }

    startsWith(prefix) {
        return this.findNode(prefix) !== null;
    }

    findNode(value) {
        let node = this.root;

        for (const char of value.toLowerCase()) {
            if (!node.children.has(char)) {
                return null;
            }

            node = node.children.get(char);
        }

        return node;
    }
}

const dictionary = new Trie();

["javascript", "java", "python", "react"].forEach(word => {
    dictionary.insert(word);
});

console.log(dictionary.search("java"));       // true
console.log(dictionary.search("jav"));        // false
console.log(dictionary.startsWith("jav"));    // true
console.log(dictionary.startsWith("py"));     // true


//84. Graph algorithms – BFS and DFS

const graph = {
    A: ["B", "C"],
    B: ["D", "E"],
    C: ["F"],
    D: [],
    E: ["F"],
    F: []
};

function bfs(graph, start) {
    const visited = new Set([start]);
    const queue = [start];
    const result = [];

    while (queue.length > 0) {
        const node = queue.shift();
        result.push(node);

        for (const neighbour of graph[node]) {
            if (!visited.has(neighbour)) {
                visited.add(neighbour);
                queue.push(neighbour);
            }
        }
    }

    return result;
}

function dfs(graph, start, visited = new Set(), result = []) {
    if (visited.has(start)) return result;

    visited.add(start);
    result.push(start);

    for (const neighbour of graph[start]) {
        dfs(graph, neighbour, visited, result);
    }

    return result;
}

console.log("BFS:", bfs(graph, "A"));
console.log("DFS:", dfs(graph, "A"));


//85. Node.js event loop and asynchronous operations

console.log("1. Synchronous start");

setTimeout(() => {
    console.log("5. Timer callback");
}, 0);

setImmediate(() => {
    console.log("6. Immediate callback");
});

Promise.resolve().then(() => {
    console.log("4. Promise callback");
});

process.nextTick(() => {
    console.log("3. Next tick callback");
});

console.log("2. Synchronous end");

//86. IndexedDB – Browser database
