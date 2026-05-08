import { readdir } from "node:fs/promises";
import { join } from "node:path";
try {
  // 读取目录内容
  const path = join(import.meta.dirname, "./test");
  console.log(`Reading directory: ${path}`);
  const files = await readdir(path, { withFileTypes: true });
  console.log("Directory contents:", files);
  const list = files.map((file) => `${path}/${file.name}`);
  console.log("Directory contents:", list);
} catch (err) {
  console.error("Error reading directory:", err);
}
