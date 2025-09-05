// import { readFile } from 'node:fs/promises';
import { readFile } from "fs";
// const content = await readFile('./text.txt', 'utf-8');
readFile("./text.txt", "utf-8", (err, content) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("File content:", content);
  setTimeout(() => {
    console.log("timeout");
  }, 0);

  setImmediate(() => {
    console.log("immediate");
  });
});

console.log("main");
