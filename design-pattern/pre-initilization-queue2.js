/*
预初始化队列  采用队列和命令模式实现
将任务添加到队列中等待初始化完成后再依次执行
*/

import { EventEmitter } from "events";

class InitializedState {
  async query(qstr) {
    console.log(`Query exected: ${qstr}`);
  }
}

const METHODS_REQUEST_CONNECTION = ["query"];
const deactivate = Symbol("deactivate");

class QueuingState {
  constructor(db) {
    this.db = db;
    this.commandsQueue = [];
    METHODS_REQUEST_CONNECTION.forEach((method) => {
      this[method] = function (...args) {
        console.log(`Requset query: ${args}`);
        return new Promise((resolve, reject) => {
          const command = () => {
            db[method](...args).then(resolve, reject);
          };
          this.commandsQueue.push(command);
        });
      };
    });
  }

  [deactivate]() {
    this.commandsQueue.forEach((command) => command());
    this.commandsQueue = [];
  }
}

class DB extends EventEmitter {
  constructor() {
    super();
    this.state = new QueuingState(this);
  }

  async query(qstr) {
    return this.state.query(qstr);
  }

  connect() {
    setTimeout(() => {
      this.connected = true;
      this.emit("connected");
      const oldState = this.state;
      this.state = new InitializedState(this);
      oldState[deactivate] && oldState[deactivate]();
    }, 500);
  }
}

export const db = new DB();
