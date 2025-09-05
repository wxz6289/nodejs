import { readFile } from "node:fs/promises";

async function loadWasm() {
  const wasmBuffer = await readFile(new URL("./fib.wasm", import.meta.url));
  const { instance } = await WebAssembly.instantiate(wasmBuffer);
  return instance;
}
loadWasm()
  .then((instance) => {
    const {
      exports: { fib },
    } = instance;
    console.log("Result of fib(8):", fib(8));
    console.log("WebAssembly module loaded successfully");
  })
  .catch((err) => {
    console.error("Error loading WebAssembly module:", err);
  });
