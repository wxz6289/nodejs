import { SubsetSum } from "../subset-sum.js";

process.on("message", (msg) => {
  console.log("worker:", msg);
  const subsetSum = new SubsetSum(msg.sum, msg.set);

  subsetSum.on("match", (data) => {
    process.send({ event: "match", data });
  });

  subsetSum.on("end", (data) => {
    process.send({ event: "end", data });
  });

  subsetSum.start().catch((e) => {
    console.error(e);
  });
});

process.send("ready");

process.on("UnhandledPromiseRejection", (e) => {
  console.log("worker:", e);
});
