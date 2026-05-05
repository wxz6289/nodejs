import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";
import { pipeline } from "node:stream/promises";

const ac = new AbortController();
const { signal } = ac;

setImmediate(() => ac.abort());

try {
  await pipeline(
    createReadStream("index.html"),
    createGzip(),
    createWriteStream("index.html.gz"),
    { signal },
  );

  console.log("Pipeline succeeded.");
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Pipeline was aborted.");
  } else {
    console.error("Pipeline failed:", err);
  }
}
