// import { EventTarget } from 'events';

process.on("error", (e) => {
  console.log(e.message);
});

process.on("uncaughtException", (e) => {
  console.log("uncaughtException:", e.message);
});

function handler1(event) {
  console.log(event.type); // Prints 'foo'
  event.a = 1;
}

async function handler2(event) {
  console.log(event.type); // Prints 'foo'
  console.log(event.a); // Prints 1
}

const handler3 = {
  handleEvent(event) {
    console.log(event.type); // Prints 'foo'
  },
};

const handler4 = {
  async handleEvent(event) {
    console.log(event.type); // Prints 'foo'
  },
};

const target = new EventTarget();

target.addEventListener("foo", handler1);
target.addEventListener("foo", handler2);
target.addEventListener("foo", handler3);
target.addEventListener("foo", handler4, { once: true });

console.log(Object.getPrototypeOf(target), "target");

const result = target.dispatchEvent("foo");
console.log(result);
