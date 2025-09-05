import { readFile } from "node:fs/promises";

try {
  // 读取文件内容
  const data = await readFile("./text.txt", "utf-8");
  console.log("File content:", data);
} catch (err) {
  if (err.code === "ENOENT") {
    console.error("File does not exist");
  } else if (err.code === "EACCES") {
    console.error("Permission denied");
  } else {
    console.error("An error occurred:", err);
  }
}
