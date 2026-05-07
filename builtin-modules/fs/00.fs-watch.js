import { watch } from "node:fs";

try {
  const watcher = watch(
    "./test/world.txt",
    { encoding: "utf8" },
    (eventType, filename) => {
      if (filename) console.log(eventType, filename);
    },
  );

  watcher.on("error", (error) => {
    console.error("error opps!");
    console.log(error.name, error.message);
  });

  watcher.on("close", () => {
    console.log("watcher closed");
  });
} catch (e) {
  console.error("catch:", e);
}
