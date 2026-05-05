import { createReadStream, createWriteStream } from "fs";

function copyFile(sourceFilename, destinationFilename) {
  return new Promise((resolve, reject) => {
    const input = createReadStream(sourceFilename);
    const output = createWriteStream(destinationFilename);

    const handleError = (e) => {
      reject(e);
    };

    input.on("data", (chunk) => {
      let hasMoreRoom = output.write(chunk);
      if (!hasMoreRoom) {
        input.pause();
      }
    });

    input.on("end", () => {
      output.end();
    });

    input.on("error", handleError);

    output.on("drain", () => {
      input.resume();
    });

    output.on("error", handleError);

    output.on("finish", () => {
      resolve();
    });
  });
}

let [from, to] = process.argv.slice(2);
console.log(`Copying file ${from} to ${to} ...`);

await copyFile(from, to);
console.log("done!");
