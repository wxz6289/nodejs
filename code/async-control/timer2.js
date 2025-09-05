import { setTimeout as delay } from "node:timers/promises";

async function performTasks() {
  try {
    const promise = delay(1000);
    console.log("Waiting for 1 second...");
    await promise;
    console.log("Delay of 1 second completed");

    console.log("Waiting for another second...");
    const promise2 = delay(1000);
    await promise2;
    console.log("Another delay of 1 second completed");
  } catch (error) {
    console.error("Error:", error);
  } finally {
    console.log("All promises completed");
  }
}

performTasks();
