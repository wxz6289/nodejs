process.nextTick(() => console.log(2));
setTimeout(() => console.log(3), 0);
setImmediate(() => console.log(1));
process.nextTick(() => console.log(22));
setImmediate(() => console.log(11));
Promise.resolve().then(() => console.log("p"));

// setImmedidate()注册的回调会在事件循环的当前轮次的下一个轮次执行,也即是插队执行
// process.nextTick()注册的回调会在当前轮次的微任务中执行
