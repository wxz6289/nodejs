import fetch from "node-fetch";
import Fastify from "fastify";

const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 4000;
const TARGET = process.env.TARGET || "localhost:3000";

const server = new Fastify();

server.get("/", async () => {
  const req = await fetch(`http://${TARGET}/recipe/42`);
  const producer_data = await req.json();
  return {
    consumer_id: process.pid,
    producer_data,
  };
});

server.post("/data", async (req, reply) => {
  console.log("req: ", req.body);
  return {
    ...req.body,
    consumer_id: process.pid,
  };
});

await server.listen({ host: HOST, port: PORT });

console.log(`consumer running on http://${HOST}:${PORT}`);
