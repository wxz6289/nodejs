import { arrayBuffer } from "node:stream/consumers";
import { Readable } from "node:stream";
import { TextEncoder } from "node:util";

const encoder = new TextEncoder();

const dataArray = encoder.encode("Hello, ArrayBuffer!");

const readable = Readable.from([dataArray]);
const data = await arrayBuffer(readable);
const decoder = new TextDecoder();

console.log(decoder.decode(data)); // "Hello, ArrayBuffer!"
console.log(`${data.byteLength} bytes`);
