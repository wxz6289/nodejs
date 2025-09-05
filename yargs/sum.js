import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const argv = yargs(hideBin(process.argv))
  .command("sum <a> <b>", "Add two numbers", (yargs) => {
    return yargs
      .positional("a", {
        describe: "The first number",
        type: "number",
      })
      .positional("b", {
        describe: "The second number",
        alias: "t",
        default: 0,
        type: "number",
      });
  })
  .help()
  .version().argv;

console.log(argv);

const result = argv._[0] === "sum" ? argv.a + argv.t : 0;
console.log(result);
