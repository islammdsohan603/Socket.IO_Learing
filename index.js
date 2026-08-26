const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Create Socket.IO Server
const io = new Server(server);

// Serve index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Socket.IO Connection
io.on("connection", (socket) => {
    console.log("🟢 Client connected:", socket.id);

    // Send current time every 2 seconds
    const interval = setInterval(() => {
        const currentTime = new Date().toLocaleTimeString();

        socket.send(currentTime);
    }, 1000);

    // Disconnect
    socket.on("disconnect", () => {
        console.log("🔴 Client disconnected:", socket.id);

        // Clear interval when client disconnects
        clearInterval(interval);
    });
});

// Start Server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});