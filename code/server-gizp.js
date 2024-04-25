import { createGzip } from "zlib";
import { createServer } from "http";
import { dirname } from "path";
import { createReadStream } from "fs";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

createServer((request, response) => {
  const raw = createReadStream(__dirname + "/index.html");
  const acceptEncoding = request.headers["accept-encoding"] ?? "";
  response.setHeader("Content-Type", "text/plain");
  console.log(acceptEncoding);

  if (acceptEncoding.includes("gzip")) {
    console.log("encoding with gzip");
    response.setHeader("Content-Encoding", "gzip");
    raw.pipe(createGzip()).pipe(response);
  } else {
    console.log("no encoding");
    raw.pipe(response);
  }
}).listen(process.env.PORT || 1337);

console.log("server running on localhost:1337");
