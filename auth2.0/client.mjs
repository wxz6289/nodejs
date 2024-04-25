import express from "express";
import request from "sync-request";
import { URL, format } from "url";
import qs from "qs";
import cons from "consolidate";
import querystring from "querystring";
import _ from "underscore";

const app = express();

app.engine("html", cons.underscore);
app.set("view engine", "html");
app.set("views", "client");

const authServer = {
  authorizationEndpoint: "http://localhost:9001/authorize",
  tokenEndpoint: "http://localhost:9001/token",
};

const client = {
  client_id: "oauth-client-1",
  client_secret: "oauth-client-secret-1",
  redirect_uris: ["http://localhost:9000/callback"],
};

const protectedResource = "http://localhost:9002/resource";

let state = null;
let access_token = null;
let scope = null;

app.get("/", function (req, res) {
  res.render("index", { access_token: access_token, scope: scope });
});

app.get("/authorize", function (req, res) {
  const authorizeUrl = buildUrl(authServer.authorizationEndpoint, {
    response_type: "code",
    client_id: client.client_id,
    redirect_uri: client.redirect_uris[0],
  });
  console.log("authorizeUrl:", authorizeUrl);
  res.redirect(authorizeUrl);
});

app.get("/callback", function (req, res) {
  const code = req.query.code;
  const form_data = qs.stringify({
    grant_type: "authorization_code",
    code,
    redirect_uri: client.redirect_uris[0],
  });

  const headers = {
    "Content-Type": "application/x-www-urlencoded",
    Authorization:
      "Basic " +
      encodeClientCredentials(client.client_id, client.client_secret),
  };

  const tokens = request("POST", authServer.tokenEndpoint, {
    body: form_data,
    headers,
  });
  res.render("index", { access_token: body.access_token });
});

app.get("/fetch_resource", function (req, res) {
  /*
   * Use the access token to call the resource server
   */
});

const buildUrl = (base, options, hash) => {
  const newUrl = new URL(base);
  const searchParams = new URLSearchParams(options);
  newUrl.search = searchParams.toString();
  if (hash) {
    newUrl.hash = hash;
  }
  return format(newUrl);
};

const encodeClientCredentials = (clientId, clientSecret) => {
  return Buffer.from(
    querystring.escape(clientId) + ":" + querystring.escape(clientSecret),
  ).toString("base64");
};

app.use("/", express.static("files/client"));

const server = app.listen(9000, "localhost", () => {
  const { host, port } = server.address();
  console.log("OAuth Client is listening at http://%s:%s", host, port);
});
