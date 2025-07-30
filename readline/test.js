import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

/* async function readNumber(prompt) {
  const rl = readline.createInterface({ input, output });
  let num;
  do {
    num = await rl.question("Please enter a number: ");

  } while (!isFinite(num));
  rl.close();
  if(num == null  || num?.trim() === "") {
      return;
  }
  return +num;
}

let n = await readNumber();
console.log(n); */

/* const names = ["David", "Cynthia", "Raymond", "Clayton", "Jennifer"];
const name = await rl.question("Enter a name to search for: ");
const position = names.indexOf(name);

if (position >= 0) {
  console.log("Found " + name + " at position " + position);
}else {
  console.log(name + " not found in array.");
}

rl.close(); */

const rl = readline.createInterface({ input, output });

/*   rl.on('line', (line) => {
    if (line.trim() === '') {
      console.log('You entered an empty line.');
    } else {
      console.log(`You entered: ${line}`);
    }
  })
    // .on('history', (history) => {
    //   console.log('History of inputs:');
    //   history.forEach((entry, index) => {
    //     console.log(`${index + 1}: ${entry}`);
    //   })
    // })
    .on('close', () => {
      console.log('Input stream closed.');
    });
rl.prompt();
    console.log("rl:", rl.getPrompt());

    // rl.write('Please enter some text (type "exit" to quit):\n'); */

for await (const line of rl) {
  if (line.trim() === "exit") {
    console.log("Exiting...");
    break;
  } else if (line.trim() === "") {
    console.log("You entered an empty line.");
  } else {
    console.log(`You entered: ${line}`);
  }
}
