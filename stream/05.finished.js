import { finished } from "node:stream/promises";
import { createReadStream } from "node:fs";

const rs = createReadStream("index.html.gz");

async function run() {
  await finished(rs, { cleanup: true });
  console.log("Stream is done reading.");
}

run().catch(console.error);
rs.resume();
