import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";

const ac = new AbortController();
const { signal } = ac;

setTimeout(() => ac.abort(), 1500);

function createGenerator(param, { signal }) {
  return async function* (source) {
    yield await longProcess({ signal });
    yield param;
  };
}

try {
  await pipeline(
    createGenerator("hello world", { signal }),
    async function* (source, { signal }) {
      for await (const chunk of source) {
        yield await processChunk(chunk, { signal });
      }
    },
    createWriteStream("test/uppercase.txt"),
    { signal },
  );
  console.log("Pipeline succeeded.");
} catch (err) {
  if (err.name === "AbortError") {
    console.log("Pipeline was aborted.");
    process.exit(1);
  } else {
    console.error("Pipeline failed:", err);
    process.exit(2);
  }
}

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

async function longProcess({ signal }) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      return reject(new Error("Aborted"));
    }
    setTimeout(() => {
      if (signal.aborted) {
        return reject(new Error("Aborted"));
      }
      resolve("hi king");
    }, 2000);
  });
}
