import fastify from "fastify";
import { LRUCache } from "lru-cache";

const server = fastify();
const lru = new LRUCache({
  max: 4096,
  length: (payload, key) => payload.length + key.length,
  maxAge: 10 * 60 * 1_000,
});

const port = process.env.PORT ?? 3000;

server.get("/account/:account", async (req, reply) => {
  return getAccount(req.params.account);
});

await server.listen({ port });
console.log(`http://localhost:${port}`);

async function getAccount(account) {
  const cached = lru.get(account);
  if (cached) {
    console.log("cache hit");
    return JSON.parse(cached);
  }
  console.log("cache miss");
  const result = await fetch(`https://api.github.com/users/${account}`);
  const body = await result.text();
  lru.set(account, body);
  return JSON.parse(body);
}
