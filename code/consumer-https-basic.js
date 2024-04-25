import fetch from "node-fetch";
import Fastify from "fastify";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { Agent } from "https";

import { readFileSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));

const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 4000;
const TARGET = process.env.TARGET || "localhost:3000";

process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0;
// process.env.NODE_TLS_MIN_PROTOCAL_VERSION = 'TLSv1.2';

const options = {
  agent: new Agent({
    ca: readFileSync(__dirname + "/tls2/ca-certificate.cert"),
  }),
};

const server = new Fastify();

server.get("/", async () => {
  const req = await fetch(`https://${TARGET}/recipe/42`, options);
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
