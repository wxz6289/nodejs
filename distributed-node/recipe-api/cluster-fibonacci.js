import Fastify from "fastify";

const server = new Fastify();

server.get("/:n", (req, res) => {
  const n = Number(req.params.n);
  const result = fibonacci(n);
  res.send({ result: result.toString() });
});

server.listen({ port: 3000 }, () => {
  console.log("Server is running on port 3000");
});

function fibonacci(n) {
  let prev = 1n;
  let curr = 1n;
  for (let i = 2; i < n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}
