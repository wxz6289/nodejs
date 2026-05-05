import { ReadableStream } from "node:stream/web";
import { setInterval as every } from "node:timers/promises";
import { performance } from "node:perf_hooks";

const stream = new ReadableStream({
  async start(controller) {
    for await (const _ of every(1000)) {
      controller.enqueue(
        `Current time: ${new Date().toISOString()}, Performance time: ${performance.now()}\n`,
      );
    }
  },
});

for await (const chunk of stream) {
  process.stdout.write(chunk);
}
