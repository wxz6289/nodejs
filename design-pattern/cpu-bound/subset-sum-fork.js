import { EventEmitter } from "events";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { ProcessPool } from "./process-pool.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const workerFile = join(__dirname, "workers", "subset-sum-process-worker.js");
const workers = new ProcessPool(workerFile, 2);

export class SubsetSum extends EventEmitter {
  constructor(sum, set) {
    super();
    this.sum = sum;
    this.set = set;
  }

  async start() {
    console.log("fork:", this.set, this.sum);
    const worker = await workers.acquire();
    console.log("work:", worker);
    worker.send({ sum: this.sum, set: this.set });

    const onMessage = (msg) => {
      console.log("msg:", msg);
      if (msg.event === "end") {
        worker.removeListener("message", onMessage);
        workers.release(worker);
      }
      this.emit(msg.event, msg.data);
    };

    worker.on("message", onMessage);
  }
}
