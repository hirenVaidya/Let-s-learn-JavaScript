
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
