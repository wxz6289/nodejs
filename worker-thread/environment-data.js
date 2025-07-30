import {
  isMainThread,
  getEnvironmentData,
  setEnvironmentData,
  parentPort,
  Worker,
} from "worker_threads";

if (isMainThread) {
  setEnvironmentData("hello", { name: "King" });
  const worker = new Worker(import.meta.filename);
  worker.on("message", (data) => {
    console.log("msg:", data, getEnvironmentData("age"));
  });
} else {
  const data = getEnvironmentData("hello");
  setEnvironmentData("age", { age: 23 });
  setTimeout(() => {
    parentPort.postMessage("done");
  }, 1000);
  console.log(data);
}
