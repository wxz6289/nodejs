import { setTimeout as delay } from "node:timers/promises";

const promise = delay(1000).then(() => {
  return "Delay of 1 second completed";
});

promise
  .then((result) => {
    console.log("Promise resolved:", result);
    return delay(1000).then(() => {
      return "Another delay of 1 second";
    });
  })
  .then((result) => {
    console.log("Second promise resolved:", result);
  })
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(() => {
    console.log("All promises completed");
  });
