import grpc from "@grpc/grpc-js";
import loader from "@grpc/proto-loader";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const pkgDef = await loader.load(__dirname + "/../shared/grpc-recipt.proto");
const recipe = grpc.loadPackageDefinition(pkgDef).recipe;

const HOST = process.env.HOST || "0.0.0.0";
const PORT = process.env.PORT || 3000;

const server = new grpc.Server();

server.addService(recipe.RecipeService.service, {
  getMetaData: (_call, cb) => {
    cb(null, {
      pid: process.pid,
    });
  },
  getRecipe: (call, cb) => {
    if (call.request.id !== 42) {
      return cb(new Error(`unknown recipe ${call.request.id}`));
    }
    cb(null, {
      id: 42,
      name: "Chicken Tikka Masala",
      steps: "Throw it in a pot ...",
      ingredients: [
        { id: 1, name: "Chicken", quantity: "1 lb" },
        { id: 2, name: "Sauce", quantity: "2 cups" },
      ],
    });
  },
});

server.bindAsync(
  `${HOST}:${PORT}`,
  grpc.ServerCredentials.createInsecure(),
  (err) => {
    if (err) throw err;
    // server.start();
    console.log(`producer running at http://${HOST}:${PORT}`);
  },
);
