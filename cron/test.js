import cron from "node-cron";

const task = cron.schedule(
  "*/2 * * * * *",
  () => {
    console.log("Log to console every minute");
  },
  {
    scheduled: true,
    timezone: "China/Beijing",
  },
);

task.start();
