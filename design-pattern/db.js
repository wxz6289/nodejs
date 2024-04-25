import { EventEmitter } from "node:events";

class DB extends EventEmitter {
  connected = false;
  connect() {
    setTimeout(() => {
      this.connected = true;
      this.emit("connected");
    });
  }
  async query(queryString) {
    if (!this.connected) {
      throw Error("Not connected yet!");
    }
    console.log(`Query executed: ${queryString}`);
  }
}

export const db = new DB();

db.once("connect", () => db.connect());
