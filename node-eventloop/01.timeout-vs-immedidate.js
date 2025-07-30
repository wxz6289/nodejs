import { readFile } from "fs";

setInterval(() => {
  console.log("interval");
}, 1000);

setTimeout(() => {
  console.log("timeout");
}, 0);

setImmediate(() => {
  console.log("immediate");
});

process.nextTick(() => {
  console.log("nextTick");
});

readFile(import.meta.url, () => {
  console.log("readfile");
});
