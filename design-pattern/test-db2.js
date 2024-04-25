import { once } from "events";
import { db } from "./db.js";

async function initialize() {
  db.connect();
  await once(db, "connected");
}

async function updateLastAccess() {
  await db.query(`Insert ${Date.now()} into LastAccess`);
}

initialize().then(() => {
  updateLastAccess();
  setTimeout(() => {
    updateLastAccess();
  }, 300);
});
