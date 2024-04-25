import { ApolloClient, InMemoryCache } from "@apollo/client";

const uri = import.meta.env.VITE_API_URL;

console.log("uri:", uri);

const cache = new InMemoryCache();

const client = new ApolloClient({
  uri,
  cache,
  headers: {
    authorization: localStorage.getItem("token"),
  },
  connectToDevTools: true,
});

export default client;
