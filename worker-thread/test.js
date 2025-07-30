import { isMainThread, Worker, workerData, parentPort } from "worker_threads";
import { fileURLToPath } from "url";

if (isMainThread) {
  const data = "main data";
  console.log(import.meta.resolve("./test.js"), "ddd");
  console.log(fileURLToPath(import.meta.url));
  const worker = new Worker(fileURLToPath(import.meta.url), {
    workerData: data,
  });
  worker.on("message", (msg) => {
    console.log("main:", msg);
    console.log(atob(msg));
  });
} else {
  const source = workerData;
  console.log("other:", source);
  parentPort.postMessage(btoa(source.toUpperCase()));
}
