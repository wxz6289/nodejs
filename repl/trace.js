const log = () => {
  console.log("This is a log message");
  console.trace("This is a trace message");
  console.error("This is an error message");
};

function test() {
  log();
  console.log("Test function executed");
}

// test();

function test2() {
  console.debug("This is a debug message");
  console.assert(false, "This is an assertion failure message");
  console.dir({ key: "value" }, { depth: 2, colors: true });
  console.group("Group Title");
  console.log("Inside group");
  console.log("Another log inside group");
  console.groupCollapsed("Collapsed Group Title");
  console.log("Inside collapsed group");
  console.groupEnd();
  console.table([
    { a: 1, b: 2 },
    { a: 3, b: 4 },
  ]);
  console.time("Timer");
  for (let i = 0; i < 1000000; i++) {}
  console.timeEnd("Timer");
}

test2();
