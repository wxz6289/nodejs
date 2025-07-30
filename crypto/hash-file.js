import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const hasher = createHash("sha1");
hasher.setEncoding("hex");
hasher.write(await readFile("./test.txt"));
hasher.end();

const fileHash = hasher.read();

console.log(fileHash);
