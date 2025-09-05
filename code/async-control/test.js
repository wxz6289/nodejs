const operations = [
  { fn: (args) => console.log("Operation 1 executed", args), args: [1, 2] },
  { fn: (args) => console.log("Operation 2 executed", args), args: [3, 4] },
  { fn: (args) => console.log("Operation 3 executed", args), args: [5, 6] },
];

function executeOperationWithArgs(op, callback) {
  const { fn, args } = op;
  fn(args, callback);
}

function serialProcedure(operation) {
  if (!operation) process.exit(0);
  executeOperationWithArgs(operation, (result) => {
    console.log(result);
    serialProcedure(operations.shift());
  });
}

serialProcedure(operations.shift());
