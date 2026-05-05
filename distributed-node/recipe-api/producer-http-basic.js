#!/usr/bin/env node

import Fastify from "fastify";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const key = await readFile(__dirname + "/tls/producer-private-key.key");
const cert = await readFile(
  __dirname + "/../shared/tls/producer-certificate.cert",
);

const server = new Fastify({
  https: {
    key,
    cert,
    // rejectUnauthorized: false,
  },
});

const port = process.env.PORT || 3000;
const host = process.env.HOST || "0.0.0.0";

server.get("/recipe/:id", (req, res) => {
  console.log(`worker request pid: ${process.pid}`);
  const id = Number(req.params.id);
  console.log("id:", id);
  if (id !== 42) {
    res.statusCode = 404;
    return { error: "not_found" };
  }
  return {
    id: 42,
    name: "Chicken Tikka Masala",
    steps: "Throw it in a pot ...",
    ingredients: [
      { id: 1, name: "Chicken", quantity: "1 lb" },
      { id: 2, name: "Sauce", quantity: "2 cups" },
    ],
  };
});

server.listen({ port, host }, () => {
  console.log(`worker pid: ${process.pid}`);
  console.log(`Server is running on https://${host}:${port}`);
});
