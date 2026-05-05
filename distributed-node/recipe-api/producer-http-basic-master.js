#!/usr/bin/env node

import cluster from "node:cluster";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const __dirname = dirname(fileURLToPath(import.meta.url));

const numCPUs = os.cpus().length;
console.log(
  `Master process ${process.pid} is running and clustering to ${numCPUs} processes`,
);

cluster.setupPrimary({
  exec: __dirname + "/producer-http-basic.js",
});

cluster.fork();
cluster.fork();

cluster
  .on("exit", (worker, code, signal) => {
    console.log(
      `Worker ${worker.process.pid} died with code ${code} and signal ${signal}`,
    );
    // cluster.fork();
  })
  .on("disconnect", (worker) => {
    console.log(`Worker ${worker.process.pid} disconnected`);
  })
  .on("listening", (worker, address) => {
    console.log(`Worker ${worker.process.pid} is listening on ${address.port}`);
  })
  .on("message", (worker, message) => {
    console.log(`Worker ${worker.process.pid} sent message: ${message}`);
  })
  .on("error", (error) => {
    console.log(`Worker error: ${error.message}`);
  })
  .on("online", (worker) => {
    console.log(`Worker ${worker.process.pid} is online`);
  });
