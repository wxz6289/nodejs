import { blob } from "node:stream/consumers";

const dataBlob = new Blob(["Hello, Blob!"]);

const readable = dataBlob.stream();
const data = await blob(readable);

console.log(`${data.size}`);
console.log(await data.text()); // "Hello, Blob!"
