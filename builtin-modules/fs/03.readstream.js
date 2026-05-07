import { open } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { join } from "node:path";

const fileUrl = "https://doc.closeai-asia.com/tutorial/introduction.html";
const outputFile = join(process.cwd(), "./test/closeai.html");

async function downloadFile(fileName) {
  const response = await fetch(fileUrl);
  if (!response.ok || !response.body) {
    throw new Error(`Failed to fetch ${fileUrl}: ${response.statusText}`);
  }
  const fileStream = response.body;
  await pipeline(fileStream, createWriteStream(fileName));
  console.log(`File downloaded and saved to ${fileName}`);
}

async function readFile(filePath) {
  const fd = await open(filePath, "r");
  const readStream = fd.createReadStream({ encoding: "utf8" });
  try {
    for await (const chunk of readStream) {
      console.log("-- Chunk start --");
      console.log(chunk);
      console.log("-- Chunk end --");
    }
    console.log("Finished reading file:", filePath);
  } catch (err) {
    process.stderr.write(`Error reading file: ${err.message}`);
  }
}

try {
  await downloadFile(outputFile);
  await readFile(outputFile);
} catch (err) {
  console.error("Error:", err);
}

/* const fd = await open(process.argv[2]);
fd.createReadStream().pipe(process.stdout); */
