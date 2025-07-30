import { Transform } from "stream";

class GrepStream extends Transform {
  constructor(pattern) {
    super({ decodeStrings: false });
    this.pattern = pattern;
    this.incompleteLine = "";
  }
  _transform(chunk, encoding, callback) {
    if (typeof chunk != "string") {
      return callback(new Error("Excepted a string but got a buffer"));
    }

    let lines = (this.incompleteLine + chunk).split(/\n|\r\n/);
    this.incompleteLine = lines.pop();
    let output = lines.filter((l) => this.pattern.test(l)).join("\n");
    if (output) {
      output += "\n";
    }
    callback(null, output);
  }
  _flush(callback) {
    if (this.pattern.test(this.incompleteLine)) {
      callback(null, this.incompleteLine + "\n");
    }
  }
}

const pattern = new RegExp(process.argv[2]);
process.stdin
  .setEncoding("utf8")
  .pipe(new GrepStream(pattern))
  .pipe(process.stdout)
  .on("error", () => {
    process.exit();
  });
