
import "dotenv/config";

import { createServer } from "http";
import app from "./app";
import connectDB from "./config/db";
import { ws } from "./websocket/websocketServer.js";

const PORT = process.env.PORT || 5000;

const server = createServer(app);

// Handle WebSocket upgrade requests
server.on("upgrade", (request, socket, head) => {
    const url = new URL(
        request.url || "",
        `http://${request.headers.host || "localhost"}`
    );

    if (!url.pathname.startsWith("/document/")) {
        socket.destroy();
        return;
    }

    ws.handleUpgrade(request, socket, head, (websocket) => {
        ws.emit("connection", websocket, request);
    });
});

const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("WebSocket server ready");
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
