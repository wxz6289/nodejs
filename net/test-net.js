import { createServer } from "net";

const server = createServer((socket) => {
  socket.end("Goodbye!\n");
}).on("error", (err) => {
  throw err;
});

server.listen(() => {
  console.log(`Server running at`, server.address());
});

setTimeout(() => {
  server.close(() => {
    console.log("server is closed!");
  });
}, 10000);
