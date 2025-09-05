class EventLoop {
  constructor() {
    this.macroTasks = []; // 宏任务队列
    this.microTasks = []; // 微任务队列
    this.running = false;
  }

  setTimeout(callback, delay = 0) {
    this.macroTasks.push({ type: "timeout", callback, delay });
  }

  queueMicrotask(callback) {
    this.microTasks.push(callback);
  }

  async start() {
    this.running = true;
    console.log("🌀 Event Loop 开始运行");

    while (this.running) {
      // 先执行所有 microtasks
      while (this.microTasks.length > 0) {
        const microTask = this.microTasks.shift();
        await microTask();
      }

      // 然后执行一个宏任务
      const macroTask = this.macroTasks.shift();
      if (macroTask) {
        await new Promise((res) => setTimeout(res, macroTask.delay));
        await macroTask.callback();
      } else {
        // 没有任务了，停止循环
        this.running = false;
        console.log("✅ Event Loop 停止运行");
      }
    }
  }
}

const loop = new EventLoop();

console.log("1. 同步代码执行");

loop.queueMicrotask(async () => console.log("3. 微任务 - promise"));
loop.setTimeout(async () => console.log("4. 宏任务 - setTimeout"), 0);
loop.queueMicrotask(async () => console.log("2. 微任务 - nextTick"));

loop.start();
