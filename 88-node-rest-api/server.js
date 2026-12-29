
const http = require("node:http");

let users = [
    { id: 1, name: "Hiren" },
    { id: 2, name: "Rahul" }
];

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    // Get all users
    if (req.method === "GET" && req.url === "/users") {
        res.writeHead(200);
        return res.end(JSON.stringify(users));
    }

    // Create a user
    if (req.method === "POST" && req.url === "/users") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                if (
                    typeof data.name !== "string" ||
                    !data.name.trim() ||
                    data.name.length > 100
                ) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        error: "Valid name is required"
                    }));
                }

                const newUser = {
                    id: Math.max(0, ...users.map(user => user.id)) + 1,
                    name: data.name.trim()
                };

                users.push(newUser);

                res.writeHead(201);
                res.end(JSON.stringify(newUser));

            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({
                    error: "Invalid JSON"
                }));
            }
        });

        return;
    }

    // API not found
    res.writeHead(404);
    res.end(JSON.stringify({
        error: "Route not found"
    }));
});

server.listen(3000, () => {
    console.log("API running at http://localhost:3000");
});
