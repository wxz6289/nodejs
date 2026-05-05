import { buffer } from "node:stream/consumers";
import { Readable } from "node:stream";
import { Buffer } from "node:buffer";

const dataBuffer = Buffer.from("Hello, Buffer!");

const readable = Readable.from([dataBuffer]);

const data = await buffer(readable);

console.log(`${data.byteLength} bytes`);
console.log(data.toString()); // "Hello, Buffer!"
