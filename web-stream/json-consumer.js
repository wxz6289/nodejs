import { json } from "node:stream/consumers";
import { Readable } from "node:stream";

const items = Array.from({ length: 100 }, (_, i) => ({ item: i + 1 }));

const jsonString = JSON.stringify(items);

const readable = Readable.from([jsonString]);

const data = await json(readable);

console.log(`${data.length}`);
console.log(data[0]); // { item: 1 }
