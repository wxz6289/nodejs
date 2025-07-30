import { spawn } from "child_process";

const identify = spawn("identify", ["-verbose", "osprey.png"]);

identify.stdout.on("data", (data) => {
  console.log(`data: ${data}`);
});

identify.stderr.on("data", (data) => {
  console.log(`data: ${data}`);
});

identify.on("exit", (code) => {
  console.log(`child process exited with code: ${code}`);
});
