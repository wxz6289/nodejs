import { createServer } from "http";
import { WebSocketServer } from "ws";

const server = createServer();
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("message", (message) => {
    const buf = Buffer.from(message.buffer);
    const dv = new DataView(buf.buffer);
    for (let i = 0; i < dv.byteLength; i += 4) {
      const floatValue = dv.getFloat32(i, true);
      console.log(`Float32Array[${i}]: ${floatValue}`);
    }
    console.log("Received:", message.toString());
    // Echo the message back to the client
    ws.send(`You said: ${message.toString()}`);
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });

  ws.send("Welcome to the WebSocket server!");
});

server.listen(8080, () => {
  console.log("HTTP server is listening on port 8080");
});
