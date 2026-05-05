import Fastify from "fastify";
import mercurius from "mercurius";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const server = new Fastify();

const schema = await readFile(
  __dirname + "/../shared/tls/graphql-schema.gql",
  "utf8",
);

const HOST = process.env.HOST || "0.0.0.0";
const PORT = process.env.PORT || 3000;

const resolvers = {
  Query: {
    pid: () => process.pid,
    recipe: async (_, { id }) => {
      console.log("recipe", id, typeof id);
      if (Number(id) !== 42) {
        throw new Error(`unknown recipe ${id}`);
      }
      return {
        id: 42,
        name: "Chicken Tikka Masala",
        steps: "Throw it in a pot ...",
        ingredients: [
          { id: 42, name: "Chicken", quantity: "1 lb" },
          { id: 2, name: "Sauce", quantity: "2 cups" },
        ],
      };
    },
  },

  Recipe: {
    ingredients: async (recipe) => {
      return recipe?.id !== 42 ? [] : recipe.ingredients;
    },
  },
  Ingredient: {
    id: async (ingredient) => {
      return ingredient?.id;
    },
  },
};

server.register(mercurius, {
  schema,
  resolvers,
  graphiql: true,
});

server.listen({ port: PORT, host: HOST }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`GraphQL server started at ${address}/graphql`);
});
