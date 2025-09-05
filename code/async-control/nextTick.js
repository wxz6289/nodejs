process.nextTick(() => {
  console.log("nextTick executed", count++);
});

setImmediate(() => {
  console.log("setImmediate executed", count++);
});

queueMicrotask(() => {
  console.log("queueMicrotask executed", count++);
});

let count = 0;
console.log("immediate executed", count++);
