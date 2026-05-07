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

const isProd = process.env.NODE_ENV === "production";

const server = new ApolloServer({
  schema,
  introspection: !isProd,
  validationRules: [depthLimit(10), createComplexityLimitRule(1000)],
  formatError: (formattedError, error) => {
    const code = formattedError.extensions?.code;
    if (code === "GRAPHQL_PARSE_FAILED") {
      return {
        message:
          "GraphQL syntax error: your query is incomplete or malformed. Please check that braces/brackets are balanced and the document is not truncated.",
        locations: formattedError.locations,
        extensions: { code },
      };
    }
    if (isProd) {
      const { stacktrace, ...rest } = formattedError.extensions || {};
      return { ...formattedError, extensions: rest };
    }
    return formattedError;
  },
});

await server.start();

app.use(
  "/graphql",
  helmet({
    contentSecurityPolicy: isProd
      ? {
          directives: {
            "img-src": [
              "'self'",
              "data:",
              "https://apollo-server-landing-page.cdn.apollographql.com",
            ],
            "script-src": [
              "'self'",
              "'unsafe-inline'",
              "https://embeddable-sandbox.cdn.apollographql.com",
            ],
            "manifest-src": [
              "'self'",
              "https://apollo-server-landing-page.cdn.apollographql.com",
            ],
            "frame-src": ["'self'", "https://sandbox.embed.apollographql.com"],
          },
        }
      : false,
  }),
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:8081",
      "https://studio.apollographql.com",
    ],
  }),
  express.json(),
  expressMiddleware(server, {
    context: async ({ req }) => {
      const token = req.headers.authorization || "";
      const user = await getUser(token);
      return { models, user };
    },
  }),
);

app.listen(port, () => console.log(`server  running at localhost:${port}`));
