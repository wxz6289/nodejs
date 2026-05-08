import { cp } from "node:fs/promises";

try {
  await cp("../../path", "../path", { recursive: true });
  console.log("复制完成");
} catch (err) {
  console.error(err);
}
