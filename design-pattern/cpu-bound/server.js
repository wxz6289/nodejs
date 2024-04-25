import { createServer } from "http";
// import { SubsetSum } from './subset-sum.js';
// import { SubsetSum } from './subset-sum-defer.js'
import { SubsetSum } from "./subset-sum-fork.js";

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.writeHead(200);
  if (url.pathname !== "/subset-sum") {
    return res.end("I'm alive \n");
  }
  const data = JSON.parse(url.searchParams.get("data"));
  const sum = JSON.parse(url.searchParams.get("sum"));
  console.log("data:", data, "\nsum:", sum);
  const subsetSum = new SubsetSum(sum, data);
  subsetSum.on("match", (match) => {
    res.write(`Math: ${JSON.stringify(match)} \n`);
  });
  subsetSum.on("end", () => res.end());
  subsetSum.start();
});

process.on("uncaughtException", (e) => {
  console.log("main:", e);
});

process.on("UnhandledPromiseRejection", (e) => {
  console.log("main ", e);
});

server.listen(8888, () => console.log("server at http://localhost:8888"));
