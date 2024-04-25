import grpc from "@grpc/grpc-js";
import loader from "@grpc/proto-loader";
import Fastify from "fastify";
import { promisify } from "util";

import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const pkgDef = loader.loadSync(__dirname + "/shared/grpc-recipe.proto");
const recipe = grpc.loadPackageDefinition(pkgDef).recipe;
const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 3000;
const TARGET = process.env.TARGET || "localhost:4000";
const server = new Fastify();

const client = new recipe.RecipeService(
  TARGET,
  grpc.credentials.createInsecure(),
);

const getMetaData = promisify(client.getMetaData.bind(client));
const getRecipe = promisify(client.getRecipe.bind(client));

server.get("/", async () => {
  const [meta, recipe] = await Promise.all([
    getMetaData({}),
    getRecipe({ id: 42 }),
  ]);

  return {
    consumer_pid: process.pid,
    producer_data: meta,
    recipe,
  };
});

server.listen(PORT, HOST, () => {
  console.log(`Consumer runing at http://${HOST}:${PORT}`);
});
