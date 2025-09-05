import { WebSocketServer } from "ws";

const port = 8080;
const wss = new WebSocketServer({ port });

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("message", (message) => {
    console.log(message);
    console.log("Received:", message.toString());
    // Echo the message back to the client
    ws.send(`You said: ${message.toString()}`);
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });

  ws.send("Welcome to the WebSocket server!");
});

console.log(`WebSocket server is running on ws://localhost:${port}`);
