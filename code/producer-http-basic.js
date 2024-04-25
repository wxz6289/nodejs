#!/usr/bin/env node

import Fastify from "fastify";

const server = new Fastify();
const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 3000;

console.log(`worker pid: ${process.pid}`);

server.get("/recipe/:id", async (req, res) => {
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

await server.listen({ port: PORT, host: HOST });
console.log(`producer running at http://${HOST}:${PORT}`);
