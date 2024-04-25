import Fastify from "fastify";

try {
  const fastify = new Fastify({
    logger: true,
  });

  fastify.get("/", function (request, reply) {
    reply.send({
      message: "hello world!",
    });
  });

  await fastify.listen({
    port: 3000,
  });

  console.log(`Server is running on http://localhost:3000`);
} catch (e) {
  console.error(e);
  process.exit(1);
}
