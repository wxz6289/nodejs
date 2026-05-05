import { Writable } from "stream";
import assert from "assert";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export default class CountStream extends Writable {
  constructor(matchText, options) {
    super(options);
    this.count = 0;
    this.matcher = new RegExp(matchText, "ig");
  }

  _write(chunk, encoding, cb) {
    let matches = chunk.toString().match(this.matcher);
    if (matches) {
      this.count = matches.length;
    }
    cb();
  }

  end() {
    this.emit("total", this.count);
  }
}

//  example usage and test example

/* const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const cs = new CountStream("example");

let passed = 0;

cs.on("total", (count) => {
    assert.equal(count, 3);
    passed++;
    console.log("total:", count);
});

fs.createReadStream(__filename).pipe(cs);

process.on("exit", () => {
    console.log("passed:", passed);
}); */
