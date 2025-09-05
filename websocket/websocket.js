import WebSocket from "ws";

const socket = new WebSocket("ws://localhost:8080");

socket.addEventListener("open", (event) => {
  console.log("WebSocket connection established!");
  socket.send("Hello Server!");

  const array = new Float32Array(5);
  for (let i = 0; i < array.length; i++) {
    array[i] = i / 2;
  }
  socket.send(array);
});

socket.addEventListener("message", (event) => {
  console.log("Message from server: ", event.data);
});

socket.addEventListener("close", (event) => {
  console.log("WebSocket connection closed:", event.code, event.reason);
});

socket.addEventListener("error", (error) => {
  console.error("WebSocket error:", error);
});
