import { writeFile } from "node:fs/promises";

await writeFile("./test/world.txt", "hello world");
console.log("write file done");
