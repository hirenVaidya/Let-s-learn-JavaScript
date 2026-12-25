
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
