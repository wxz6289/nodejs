import Fastify from "fastify";

const HOST = process.env.HOST || "0.0.0.0";
const PORT = process.env.PORT || 4000;
const TARGET = process.env.TARGET || "http://localhost:3000/graphql";

const server = new Fastify();

const completeQuery = `
  query kitchen($recipeId: ID!) {
      recipe(id: $recipeId) {
        id
        ingredients {
          name
          quantity
        }
      }
    pid
}
`;

server.get("/", async (req, res) => {
  const response = await fetch(`${TARGET}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: completeQuery, variables: { recipeId: 42 } }),
  });
  const data = await response.json();
  return {
    consumer_id: process.pid,
    producer_data: data,
  };
});

server.listen({ port: PORT, host: HOST }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Consumer server started at ${address}`);
});
