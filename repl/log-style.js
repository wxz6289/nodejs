import { styleText } from "node:util";

console.log(styleText(["red"], "This is a styled log message"));
console.error(styleText(["red", "bold"], "This is a styled error message"));
console.warn(styleText(["bgGreenBright"], "This is a styled warning message"));
