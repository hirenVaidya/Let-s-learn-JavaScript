
const WebSocket = require("ws");

const server = new WebSocket.Server({
    port: 3000
});

server.on("connection", socket => {
    console.log("Client connected");

    socket.on("message", message => {
        console.log("Received:", message.toString());

        server.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({
                    message: message.toString()
                }));
            }
        });
    });

    socket.on("close", () => {
        console.log("Client disconnected");
    });
});

console.log("WebSocket server running on port 3000");


//53. Reusable JavaScript Router
// router.js