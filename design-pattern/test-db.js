import { db } from "./db.js";
import { once } from "events";

async function updateLastAccess() {
  if (!db.connected) {
    await once(db, "connected");
  }
  await db.query(`insert ${Date.now()} into LastAccess`);
}

db.connect();
await updateLastAccess();

setTimeout(() => {
  updateLastAccess();
}, 500);
