import { basename, dirname, extname } from "node:path";
const path = "/anything/dirname-basename-extname.js";
console.log("Base Name:", basename(path));
console.log("Directory Name:", dirname(path));
console.log("Extension Name:", extname(path));
