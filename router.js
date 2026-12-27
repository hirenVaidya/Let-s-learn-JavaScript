
class Router {
    constructor() {
        this.routes = new Map();

        window.addEventListener("popstate", () => {
            this.loadRoute();
        });
    }

    addRoute(path, callback) {
        this.routes.set(path, callback);
    }

    navigate(path) {
        history.pushState({}, "", path);
        this.loadRoute();
    }

    loadRoute() {
        const path = location.pathname;
        const callback = this.routes.get(path);

        if (callback) {
            callback();
        } else {
            this.renderNotFound();
        }
    }

    renderNotFound() {
        document.getElementById("app").textContent =
            "404 - Page Not Found";
    }
}

const router = new Router();

router.addRoute("/", () => {
    document.getElementById("app").textContent = "Home Page";
});

router.addRoute("/about", () => {
    document.getElementById("app").textContent = "About Page";
});

router.addRoute("/contact", () => {
    document.getElementById("app").textContent = "Contact Page";
});

router.loadRoute();
