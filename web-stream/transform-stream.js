import { TransformStream } from "node:stream/web";

const transformStream = new TransformStream({
  transform(chunk, controller) {
    console.log(`Transforming chunk: ${chunk}`);
    controller.enqueue(chunk.toUpperCase());
  },
  flush(controller) {
    console.log("Flushing stream");
    controller.terminate();
  },
});

/*
const { readable, writable } = transformStream;

const writer = writable.getWriter();
writer.write('hello');
writer.write('world');
writer.close();

 const reader = readable.getReader();

(async () => {
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    console.log(`Read chunk: ${value}`);
  }
})(); */

const { port1, port2 } = new MessageChannel();

const { readable, writable } = transformStream;
// 只传递 readable，避免 WritableStream 被锁定
port2.postMessage(readable, [readable]);

const writer = writable.getWriter();
writer.write("hello from main");
writer.write("world from main");
writer.close();

port1.onmessage = async ({ data }) => {
  const reader = data.getReader();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    console.log(`Received from worker: ${value}`);
  }
};
