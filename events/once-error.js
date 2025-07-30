import { EventEmitter, once } from "node:events";

const ee = new EventEmitter();

once(ee, "error")
  .then(([err]) => console.log("ok", err.message))
  .catch((err) => console.error("error", err.message));

ee.emit("error", new Error("boom"));
