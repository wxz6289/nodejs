import { createInterface } from "node:readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Please enter some text: ", (answer) => {
  console.log(`You entered: ${answer}`);
  // rl.close();
});

for await (const line of rl) {
  if (line.trim() === "exit") {
    console.log("Exiting...");
    rl.close();
    break;
  } else if (line.trim() === "") {
    console.log("You entered an empty line.");
  } else {
    console.log(`You entered: ${line}`);
  }
}
