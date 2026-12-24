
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
