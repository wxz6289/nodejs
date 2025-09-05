/**
  这种方式不能保证代码顺序执行
*/
import { rename, stat } from "node:fs/promises";

try {
  await rename("./text.txt", "./world.txt");
  console.log("重命名完成！");
  //检测文件状态
  const stats = await stat("./world.txt");
  console.log(`${stats.isFile() ? "文件" : "目录"} 大小: ${stats.size} 字节`);
} catch (error) {
  console.error("发生错误:", error);
}
