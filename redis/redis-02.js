import Redis from "ioredis";

const redis = new Redis("localhost:6380");

const [res_srem, res_hdel] = await redis
  .multi()
  .srem("employees", "42")
  .hdel("employees-42", "company-id")
  .exec();
console.log("srem?", !!res_srem[1], "hdel?", !!res_hdel[1]);
redis.quit();
