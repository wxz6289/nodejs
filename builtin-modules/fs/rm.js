import { rm, rmdir } from "node:fs/promises";

try {
  await rmdir("./test", { recursive: true, force: true });
  console.log("目录删除成功！");
} catch (error) {
  console.error("发生错误:", error);
}
