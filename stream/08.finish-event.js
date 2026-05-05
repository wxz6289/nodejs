import { stdin } from "node:process";

const writer = stdin;

for (let i = 0; i < 100; i++) {
  writer.write(`hello, #${i}!\n`);
}

writer.on("finish", () => {
  console.log("All writes are now complete.\n");
});

writer.end("This is the end\n");
