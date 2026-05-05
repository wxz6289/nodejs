import { styleText } from "node:util";

console.log(
  styleText(["blue", "bold"], "This is a styled log message"),
  styleText(["green", "bold"], "with some additional text"),
);
console.trace("label"); // 打印堆栈跟踪
