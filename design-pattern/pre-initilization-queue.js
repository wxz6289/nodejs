/*
预初始化队列  采用队列和命令模式实现
将任务添加到队列中等待初始化完成后再依次执行
*/

import { EventEmitter } from "events";

class DB extends EventEmitter {
  connected = false;
  commandsQueue = [];
  async query(qstr) {
    if (!this.connected) {
      console.log(`Requset query: ${qstr}`);
      return new Promise((resolve, reject) => {
        const command = () => {
          this.query(qstr).then(resolve, reject);
        };
        this.commandsQueue.push(command);
      });
    }
    console.log(`Query executed: ${qstr}`);
  }

  connect() {
    setTimeout(() => {
      this.connected = true;
      this.emit("connected");
      this.commandsQueue.forEach((command) => {
        command();
      });
      this.commandsQueue = [];
    }, 500);
  }
}

export const db = new DB();
