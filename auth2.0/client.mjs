import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import { URL, format } from "url";
import cons from "consolidate";
import querystring from "querystring";
import randomstring from "randomstring";
import _ from "underscore";

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.engine("html", cons.underscore);
app.set("view engine", "html");
app.set("views", "client");
app.use("/", express.static("files/client"));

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
let refresh_token = null;
let scope = null;

app.get("/", function (req, res) {
  res.render("index", { access_token: access_token, scope: scope });
});

app.get("/authorize", function (req, res) {
  state = randomstring.generate(8);
  const authorizeUrl = buildUrl(authServer.authorizationEndpoint, {
    response_type: "code",
    client_id: client.client_id,
    redirect_uri: client.redirect_uris[0],
    state,
  });
  console.log("authorizeUrl:", authorizeUrl);
  res.redirect(authorizeUrl);
});

app.get("/callback", async function (req, res) {
  try {
    const code = req.query.code;
    const form_data = {
      grant_type: "authorization_code",
      code,
      redirect_uri: client.redirect_uris[0],
    };

    const headers = {
      "Content-Type": "application/json",
      Authorization: `Basic ${encodeClientCredentials(client.client_id, client.client_secret)}`,
    };

    console.log("form_data:", form_data);
    const token = await fetch(authServer.tokenEndpoint, {
      method: "post",
      body: JSON.stringify(form_data),
      headers,
    })
      .then((res) => res.json())
      .catch((e) => {
        throw e;
      });
    access_token = token.access_token;
    console.log("token:", access_token);
    res.render("index", { access_token });
  } catch (e) {
    res.render("error", { error: e.message });
  }
});

app.get("/fetch_resource", async function (req, res) {
  try {
    if (!access_token) {
      throw new Error("Missing access token.");
    }
    const headers = {
      Authorization: `Bearer ${access_token}`,
    };
    const response = await fetch(protectedResource, {
      method: "post",
      headers,
    }).then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        access_token = null;
        refreshAccessToken(req, res);
      }
    });
    res.render("data", { resource: response });
  } catch (e) {
    res.render("error", { error: e.message });
  }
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

const server = app.listen(9000, "localhost", () => {
  const { address, port } = server.address();
  console.log("OAuth Client is listening at http://%s:%s", address, port);
});
