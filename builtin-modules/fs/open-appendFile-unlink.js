import { unlink, open, access, appendFile } from "node:fs/promises";

try {
  // 打开文件
  const fd = await open("./test/text.txt", "a+");
  console.log("File opened successfully");
  await fd.write("Hello, World!", null, "utf-8");
  const buf = Buffer.alloc(1024);
  const { bytesRead } = await fd.read(buf, 0, buf.length, 0);
  console.log("File content:", buf.toString("utf-8", 0, bytesRead));
  await unlink("./text.txt");
  console.log("File deleted successfully");
  await fd.close();
} catch (err) {
  if (err.code === "ENOENT") {
    console.error("File does not exist");
  } else if (err.code === "EEXIST") {
    console.log("File already exists");
  } else if (err.code === "EACCES") {
    console.error("Permission denied");
  } else {
    console.error("An error occurred:", err);
  }
}
