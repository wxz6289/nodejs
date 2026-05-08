import { rename, stat } from "node:fs/promises";

try {
  await rename("./test/text.txt", "./test/world.txt");
  console.log("重命名完成！");
  const stats = await stat("./test/world.txt");
  console.log(`${stats.isFile() ? "文件" : "目录"} 大小: ${stats.size} 字节`);
} catch (error) {
  console.error("发生错误:", error);
}
