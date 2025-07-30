import fastify from "fastify";
import { Client } from "memjs";

const server = fastify();

const memcached = Client.create("http://localhost:1211");

const port = process.env.PORT ?? 3000;

server.get("/account/:account", async (req, reply) => {
  return getAccount(req.params.account);
});

await server.listen({ port });
console.log(`http://localhost:${port}`);

async function getAccount(account) {
  const { value: cached } = await memcached.get(account);
  if (cached) {
    console.log("cache hit");
    return JSON.parse(cached);
  }
  console.log("cache miss");
  const result = await fetch(`https://api.github.com/users/${account}`);
  const body = await result.text();
  await memcached.set(account, body, {});
  return JSON.parse(body);
}
