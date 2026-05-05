import { createGzip } from "node:zlib";
import { createServer } from "node:http";
import path from "node:path";
import { createReadStream } from "node:fs";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

const server = createServer((req, res) => {
  const raw = createReadStream(__dirname + "/index.html");
  const acceptEncoding = req.headers["accept-encoding"] ?? "";
  res.setHeader("Content-Type", "text/plain");
  console.log(acceptEncoding);
  if (acceptEncoding.includes("gzip")) {
    res.setHeader("Content-Encoding", "gzip");
    raw.pipe(createGzip()).pipe(res);
  } else {
    raw.pipe(res);
  }
});

server.listen(process.env.PORT || 1337, process.env.HOST || "0.0.0.0", () => {
  console.log(
    `Server running on http://${process.env.HOST || "0.0.0.0"}:${process.env.PORT || 1337}`,
  );
});
