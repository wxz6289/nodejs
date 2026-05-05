import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";

const ac = new AbortController();
const { signal } = ac;

ac.abort();
setTimeout(() => ac.abort(), 1000);

try {
  await pipeline(
    createReadStream("test/lowercase.txt"),
    async function* (source, { signal }) {
      source.setEncoding("utf8");
      for await (const chunk of source) {
        yield await processChunk(chunk, { signal });
      }
    },
    createWriteStream("test/uppercase.txt"),
    { signal },
  );
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Pipeline was aborted.");
    process.exit(1);
  } else {
    console.error("Pipeline failed:", err);
    process.exit(2);
  }
}

console.log("Pipeline succeeded.");

function processChunk(chunk, { signal }) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      return reject(new Error("Aborted"));
    }
    setTimeout(() => {
      if (signal.aborted) {
        return reject(new Error("Aborted"));
      }
      resolve(chunk.toUpperCase());
    }, 100);
  });
}
