class EventLoop {
  constructor() {
    this.nextTickQueue = [];
    this.microtaskQueue = [];
    this.timerQueue = [];
    this.checkQueue = [];
    this.running = false;
    this.loopRound = 1;
  }

  nextTick(fn) {
    this.nextTickQueue.push(fn);
  }

  queueMicrotask(fn) {
    this.microtaskQueue.push(fn);
  }

  setTimeout(fn, delay = 0) {
    this.timerQueue.push({ fn, delay });
  }

  setImmediate(fn) {
    this.checkQueue.push(fn);
  }

  async runLoopRound() {
    console.log(`\n🔁 第 ${this.loopRound++} 轮 Event Loop 开始`);

    // 1. 执行 process.nextTick 队列
    while (this.nextTickQueue.length > 0) {
      const fn = this.nextTickQueue.shift();
      await fn();
    }

    // 2. 执行 microtask（例如 promise.then）
    while (this.microtaskQueue.length > 0) {
      const fn = this.microtaskQueue.shift();
      await fn();
    }

    // 3. 执行 timers 阶段（setTimeout）
    const timerTasks = [...this.timerQueue];
    this.timerQueue = []; // 清空
    for (const task of timerTasks) {
      await new Promise((res) => setTimeout(res, task.delay));
      await task.fn();
    }

    // 4. 执行 check 阶段（setImmediate）
    const checkTasks = [...this.checkQueue];
    this.checkQueue = [];
    for (const task of checkTasks) {
      await task();
    }
  }

  async start() {
    this.running = true;
    while (this.running) {
      if (
        this.nextTickQueue.length === 0 &&
        this.microtaskQueue.length === 0 &&
        this.timerQueue.length === 0 &&
        this.checkQueue.length === 0
      ) {
        console.log("\n✅ 所有任务完成，事件循环停止");
        this.running = false;
        return;
      }

      await this.runLoopRound();
    }
  }
}

const loop = new EventLoop();

console.log("🟢 同步开始");

loop.nextTick(async () => console.log("1️⃣ nextTick 任务"));
loop.queueMicrotask(async () => console.log("2️⃣ microtask 任务"));
loop.setTimeout(async () => console.log("3️⃣ setTimeout 宏任务"), 0);
loop.setImmediate(async () => console.log("4️⃣ setImmediate 宏任务"));

console.log("🟢 同步结束");
loop.queueMicrotask(async () => {
  console.log("5️⃣ 另一个 microtask 任务");
  loop.setImmediate(async () =>
    console.log("6️⃣ 在 microtask 中添加 setImmediate"),
  );
  loop.setTimeout(
    async () => console.log("7️⃣ 在 microtask 中添加 setTimeout"),
    0,
  );
  loop.nextTick(async () => console.log("8️⃣ 在 microtask 中添加 nextTick"));
  loop.queueMicrotask(async () =>
    console.log("9️⃣ 在 microtask 中添加另一个 microtask"),
  );
  console.log("🔵 当前 microtask 任务结束");
});

// 启动模拟的事件循环
loop.start();
