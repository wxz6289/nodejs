import { opendir } from "node:fs/promises";
import { join } from "node:path";

for await (const dirEntry of await opendir(
  join(import.meta.dirname, "./test"),
)) {
  console.log(dirEntry.name, dirEntry.isFile(), dirEntry.isDirectory());
}
