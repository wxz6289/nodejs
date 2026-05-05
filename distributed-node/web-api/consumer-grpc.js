import Fastify from "fastify";
import grpc from "@grpc/grpc-js";
import loader from "@grpc/proto-loader";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { promisify } from "node:util";

const __dirname = dirname(fileURLToPath(import.meta.url));

const pkgDef = await loader.load(__dirname + "/../shared/grpc-recipt.proto");
const recipe = grpc.loadPackageDefinition(pkgDef).recipe;

const HOST = process.env.HOST || "0.0.0.0";
const PORT = process.env.PORT || 4000;
const RAW_TARGET = process.env.TARGET || "localhost:3000";

function normalizeGrpcTarget(target) {
  // grpc-js expects "host:port", not "http://host:port/path".
  return target
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
    .split("/")[0];
}

const TARGET = normalizeGrpcTarget(RAW_TARGET);

const server = new Fastify();

const client = new recipe.RecipeService(
  TARGET,
  grpc.credentials.createInsecure(),
);

const getMetaData = promisify(client.GetMetaData.bind(client));
const getRecipe = promisify(client.GetRecipe.bind(client));

server.get("/", async (req, res) => {
  const [meta, recipe] = await Promise.all([
    getMetaData({}),
    getRecipe({ id: 42 }),
  ]);

  return {
    consumer_id: process.pid,
    producer_data: meta,
    recipe,
  };
});

server.listen({ port: PORT, host: HOST }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Consumer server started at ${address}`);
  console.log(`gRPC target: ${TARGET}`);
});
