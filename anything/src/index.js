import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import express from "express";
import { makeExecutableSchema } from "@graphql-tools/schema";
import depthLimit from "graphql-depth-limit";
import { createComplexityLimitRule } from "graphql-validation-complexity";
import helmet from "helmet";
import cors from "cors";
import models from "./models/index.js";
import * as resolvers from "./resolvers/index.js";
import { typeDefs } from "./typeDefs/index.js";
import "./db.js";
import { getUser } from "./util.js";

const port = process.env.PORT || 3000;
const app = express();
const schema = makeExecutableSchema({ typeDefs, resolvers });

const server = new ApolloServer({
  schema,
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:3001",
      "https://studio.apollographql.com",
    ],
  },
  validationRules: [depthLimit(10), createComplexityLimitRule(1000)],
});

await server.start();

/* app.use('/', (req, res) => {
  res.end('Hello');
}) */

app.use(
  "/graphql",
  helmet(),
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3001",
      "https://studio.apollographql.com",
    ],
  }),
  express.json(),
  expressMiddleware(server, {
    context: async ({ req }, res) => {
      console.log("req,... ");
      const token = req.headers.authorization;
      const user = await getUser(token);
      console.log("user:", user);
      return { models, user };
    },
  }),
);

app.listen(port, () => console.log(`server  running at localhost:${port}`));
