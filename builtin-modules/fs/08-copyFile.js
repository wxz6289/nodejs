import { copyFile } from "node:fs/promises";

await copyFile("./test/text.txt", "./test/hell.txt");

console.log("复制完成！");
