import { unlink } from "node:fs";

try {
  unlink("../test/text.txt");
  console.log("删除文件成功！");
} catch (err) {
  console.log("删除文件出错！", err);
  throw err;
}
