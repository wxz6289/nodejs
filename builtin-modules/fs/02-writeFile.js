import { writeFile } from "node:fs/promises";

try {
  await writeFile("./test/text.txt", "Hello React-native!", {
    encoding: "utf-8",
    flag: "a+",
    mode: 0o644,
  });
  console.log("File written successfully");
} catch (err) {
  if (err.code === "ENOENT") {
    console.error("File does not exist");
  } else if (err.code === "EACCES") {
    console.error("Permission denied");
  } else {
    console.error("An error occurred:", err);
  }
}
