import { db } from "./pre-initilization-queue2.js";
// import { once } from 'events'

db.connect();

db.on("connected", () => {
  console.log("connected! ...");
});

async function updateLastAccess() {
  /*  if (!db.connected) {
    await once(db, 'connected');
  } */
  await db.query(`insert ${Date.now()} into LastAccess`);
}

await updateLastAccess();

setTimeout(() => {
  updateLastAccess();
}, 500);
