import {
  MessageChannel,
  markAsUntransferable,
  isMarkedAsUntransferable,
} from "node:worker_threads";

const pooledBuffer = new ArrayBuffer(8);
const typedArray1 = new Uint8Array(pooledBuffer);
typedArray1[0] = 23;
const typedArray2 = new Float64Array(pooledBuffer);

markAsUntransferable(pooledBuffer);

const { port1 } = new MessageChannel();
try {
  port1.postMessage(typedArray1, [typedArray1.buffer]);
} catch (error) {
  console.log(error.message);
}
console.log(isMarkedAsUntransferable(typedArray2));
console.log(typedArray1);
console.log(typedArray2);
