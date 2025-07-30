import { createReadStream } from "fs";
import { createHash } from "crypto";

function hash256(filename, callback) {
  const input = createReadStream(filename);
  let hasher = createHash("sha256");

  input.on("readable", () => {
    let chunk;
    while ((chunk = input.read())) {
      hasher.update(chunk);
    }
  });

  input.on("end", () => {
    let hash = hasher.digest("hex");
    callback(null, hash);
  });

  input.on("error", callback);
}

hash256(process.argv[2], (err, hash) => {
  if (err) {
    console.error(err);
  } else {
    console.log(hash);
  }
});
