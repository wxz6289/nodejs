#!/usr/bin/env node

import Fastify from "fastify";
import fetch from "node-fetch";
import { Agent } from "node:https";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 4000;
const TARGET = process.env.TARGET || "localhost:3000";

// process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0;

const server = new Fastify();
const options = {
  agent: new Agent({
    ca: readFileSync(__dirname + "/../shared/tls/ca-certificate.cert"),
  }),
};

server.get("/", async () => {
  const req = await fetch(`https://${TARGET}/recipe/42`, options);
  const producer_data = await req.json();
  return {
    consumer_id: process.pid,
    producer_data,
  };
});

server.listen({ port: PORT, host: HOST }, () => {
  console.log(`Consumer running on http://${HOST}:${PORT}`);
});
