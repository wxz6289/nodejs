import EventEmitter from "node:events";

class MyEmitter extends EventEmitter {
  constructor() {
    super();
    // this.emit('event', 'Hello, World!');
    process.nextTick(() => {
      this.emit("event", "Hello, World!", 123);
    });
  }
}

const myEmitter = new MyEmitter();
myEmitter.on("event", (message, param) => {
  console.log("Received message:", message);
  console.log("Received param:", param);
});
