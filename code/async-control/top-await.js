import { setTimeout as delay } from "node:timers/promises";

await delay(1000);
console.log("Delay of 1 second completed");

await delay(1000);
console.log("Another delay of 1 second completed");
