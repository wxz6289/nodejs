import { stdin, stdout, exit } from "process";

function write(stream, chunk) {
  let hasMoreRoom = stream.write(chunk);
  if (hasMoreRoom) {
    return Promise.resolve(null);
  } else {
    return new Promise((resolve) => {
      stream.once("drain", resolve);
    });
  }
}

async function copy(source, destination) {
  destination.on("error", () => exit());
  for await (let chunk of source) {
    await write(destination, chunk);
  }
  destination.write("\n");
}

copy(stdin, stdout);
