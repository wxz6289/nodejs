import { createServer, request } from "http";
import { connect } from "net";
import path, { dirname } from "path";
import { readFile } from "fs";
import { fileURLToPath, URL } from "url";

const proxy = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("okay");
});

proxy.on("connect", (req, clientSocket, head) => {
  // Connect to an origin server
  const { port, hostname } = new URL(`http://${req.url}`);
  const serverSocket = connect(port || 80, hostname, () => {
    clientSocket.write(
      "HTTP/1.1 200 Connection Established\r\n" +
        "Proxy-agent: Node.js-Proxy\r\n" +
        "\r\n",
    );
    serverSocket.write(head);
    serverSocket.pipe(clientSocket);
    clientSocket.pipe(serverSocket);
  });
});

// Now that proxy is running
proxy.listen(1337, "127.0.0.1", () => {
  // Make a request to a tunneling proxy
  const options = {
    port: 1337,
    host: "127.0.0.1",
    method: "CONNECT",
    path: "www.google.com:80",
  };

  const req = request(options);
  req.end();

  req.on("connect", (res, socket, head) => {
    console.log("got connected!");

    // Make a request over an HTTP tunnel
    socket.write(
      "GET / HTTP/1.1\r\n" +
        "Host: www.google.com:80\r\n" +
        "Connection: close\r\n" +
        "\r\n",
    );
    socket.on("data", (chunk) => {
      console.log(chunk.toString());
    });
    socket.on("end", () => {
      proxy.close();
    });
  });
});
// import mime from "mime";

/* const __dirname = dirname(fileURLToPath(import.meta.url));

const server = createServer((req, res) => {
  console.log(req.url, mime.getType(req.url));

  if (req.url === "/") {
    const content = readFile(
      path.join(__dirname, "../public/index.html"),
      (err, content) => {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(content, "utf8");
      }
    );
  }
});

server.listen(5000, (err) => {
  console.log("server listening on 5000");
}); */
