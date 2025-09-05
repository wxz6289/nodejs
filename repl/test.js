import repl from "node:repl";

const server = repl.start("> ");

server.defineCommand("sayHello", {
  help: "Say hello to someone",
  action(name) {
    this.clearBufferedCommand();
    process.stdout.write(`Hello, ${name}!\n`);
    this.displayPrompt();
  },
});
server.defineCommand("reset", {
  help: "Reset the REPL",
  action() {
    this.clearBufferedCommand();
    process.stdout.write("REPL has been reset\n");
    this.displayPrompt();
  },
});

server.on("exit", () => {
  process.stdout.write("Exiting REPL...\n");
  process.exit();
});

server.on("reset", () => {
  process.stdout.write("REPL has been reset\n");
});
