
self.onmessage = function (event) {
    const limit = event.data;
    let total = 0;

    for (let i = 1; i <= limit; i++) {
        total += i;
    }

    self.postMessage(total);
};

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
