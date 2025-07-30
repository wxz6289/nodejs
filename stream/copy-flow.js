import { createReadStream, createWriteStream } from "fs";

function copyFile(sourceFilename, destinationFilename, callback) {
  const input = createReadStream(sourceFilename);
  const output = createWriteStream(destinationFilename);
  const handleError = (e) => {
    callback(e);
    process.exit();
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
    callback(null);
  });
}

let [from, to] = process.argv.slice(2);
console.log(`Copying file ${from} to ${to} ...`);
copyFile(from, to, (err) => {
  if (err) {
    console.error(err);
  } else {
    console.log("done!");
  }
});
