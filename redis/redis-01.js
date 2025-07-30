import Redis from "ioredis";

const redis = new Redis("localhost:6380");

await redis.set("foo", "bar");
const result = await redis.get("foo");
console.log(result);
redis.quit();
