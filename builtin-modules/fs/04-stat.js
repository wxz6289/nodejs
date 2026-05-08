import { stat } from "node:fs/promises";

try {
  const stats = await stat('rm.js');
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

