console.log(`pid: ${process.pid}`);
process.on("SIGINT", () => {
  console.log("Received: SIGINT");
});

process.on("SIGHUP", () => {
  console.log("Received: SIGHUP");
});

/* process.on("SIGKILL", () => {
  console.log("Received: SIGKILL");
}) */

setInterval(() => {
  console.log("continue ...");
}, 2000);

setTimeout(() => {
  console.log("exit");
  process.exit();
}, 100000);

process.setUncaughtExceptionCaptureCallback((e) => {
  console.error("Uncaught exception:", e);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("unhandledRejection:", reason);
});
