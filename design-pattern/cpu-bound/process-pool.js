import { fork } from "child_process";

export class ProcessPool {
  constructor(file, poolMax) {
    this.file = file;
    this.poolMax = poolMax;
    this.pool = [];
    this.active = [];
    this.wating = [];
  }
  acquire() {
    return new Promise((resolve, reject) => {
      let worker;
      if (this.pool.length > 0) {
        worker = this.pool.pop();
        this.active.push(worker);
        return resolve(worker);
      }

      if (this.active.length >= this.poolMax) {
        return this.wating.push({ resolve, reject });
      }

      worker = fork(this.file);
      worker.once("message", (msg) => {
        if (msg === "ready") {
          this.active.push(worker);
          return resolve(worker); // fuck
        }
        worker.kill();
        reject(new Error("Improper process start"));
      });

      worker.on("exit", (code) => {
        console.log("Worker exited with code ", code);
        this.active = this.active.filter((w) => worker !== w);
        this.pool = this.filter((w) => worker != w);
      });
    });
  }

  release(worker) {
    if (this.wating.length > 0) {
      const { resolve } = this.wating.shift();
      return resolve(worker);
    }
    this.active = this.active.filter((w) => w !== worker);
    this.pool.push(worker);
  }
}
