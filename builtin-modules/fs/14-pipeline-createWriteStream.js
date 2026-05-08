import { open } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip, createGunzip } from "node:zlib";
import { join } from "node:path";

const fileUrl = "https://doc.closeai-asia.com/tutorial/introduction.html";
const outputFile = join(import.meta.dirname, "./test/closeai.html.gz");

async function downloadFile(flileUrl, saveFileName) {
  const response = await fetch(flileUrl);
  if (!response.ok || !response.body) {
    throw new Error(`Failed to fetch ${flileUrl}: ${response.statusText}`);
  }
  const fileStream = response.body;
  await pipeline(fileStream, createGzip(), createWriteStream(saveFileName));
  console.log(`File downloaded and saved to ${saveFileName}`);
}

async function readFile(filePath) {
  const fd = await open(filePath, "r");
  const readStream = fd.createReadStream();
  const gunzipStream = readStream.pipe(createGunzip()).setEncoding("utf8");
  try {
    for await (const chunk of gunzipStream) {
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
  await downloadFile(fileUrl, outputFile);
  await readFile(outputFile);
} catch (err) {
  console.error("Error:", err);
}

/* const fd = await open(process.argv[2]);
fd.createReadStream().pipe(process.stdout); */
