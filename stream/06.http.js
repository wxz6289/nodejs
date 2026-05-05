import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  let content = "";
  req.on("data", (chunk) => {
    content += chunk;
  });
  req.on("end", () => {
    try {
      console.log("Received data:", content);
      res.write(`You sent: ${content}\n`);
      res.end("Hello, World!\n");
    } catch (err) {
      console.error("Error processing request:", err);
      res.statusCode = 500;
      res.end("Internal Server Error\n");
    }
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
