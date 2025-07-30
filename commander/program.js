#!/usr/bin/env node
import { Command, program } from "commander";

program
  .version("1.0.0")
  .option("--first")
  .option("-n, --number <value>", "A number to square")
  .option("-s, --separator <char>")
  .parse(process.argv);

// program.parse();
const options = program.opts();
const square = Math.pow(options.number, 2);
// const limit = options.first ? 1 : undefined;
// console.log(program.args[0].split(options.separator, limit));

console.log(`The square of ${options.number} is ${square}`);
