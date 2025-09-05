const { promise, reject, resolve } = Promise.withResolvers();

setTimeout(() => {
  resolve("Task completed successfully");
}, 1000);

promise
  .then((result) => {
    console.log("Result:", result);
  })
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(() => {
    console.log("All tasks completed");
  });
