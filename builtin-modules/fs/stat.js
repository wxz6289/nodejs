import { stat } from "node:fs/promises";

async function getFileStats(filePath) {
  try {
    const stats = await stat(filePath);
    console.log(
      "File Stats:",
      stats,
      stats.isFile(),
      stats.isDirectory(),
      stats.isSymbolicLink(),
      stats.size,
    );
  } catch (error) {
    console.error("Error getting file stats:", error);
  }
}
getFileStats("./text.txt");
