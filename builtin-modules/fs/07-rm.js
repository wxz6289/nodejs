import { rm } from "node:fs/promises";
// rmdir -> rm
try {
  await rm("./test", { recursive: true, force: true });
  console.log("目录删除成功！");
} catch (error) {
  console.error("发生错误:", error);
}
