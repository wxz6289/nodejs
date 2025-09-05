const baz = () => console.log("baz");
const foo = () => console.log("foo");
const bar = () => console.log("bar");
const zoo = () => console.log("zoo");
const next = () => console.log("next");

const start = () => {
  setTimeout(foo, 0);
  setImmediate(bar);
  queueMicrotask(baz);
  new Promise((resolve) => {
    resolve();
  }).then(zoo);
  process.nextTick(next);
  console.log("start");
};

const start2 = () => {
  console.log("start2");
  setImmediate(baz);
  new Promise((resolve) => {
    resolve("bar");
  }).then((result) => {
    console.log(result);
    process.nextTick(zoo);
  });
  process.nextTick(foo);
};

start2();
// start2
// bar
// foo
// zoo
// baz
