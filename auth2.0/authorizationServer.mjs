import express from "express";
import url from "url";
import bodyParser from "body-parser";
import randomstring from "randomstring";
import cons from "consolidate";
import { Level } from "level";
// import nosql from "nosql";
import querystring from "querystring";
import __ from "underscore";

// nosql.load("database.nosql");
const db = new Level("data", { valueEncoding: "json" });
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.engine("html", cons.underscore);
app.set("view engine", "html");
app.set("views", "authorizationServer");
app.set("json spaces", 4);

// authorization server information
const authServer = {
  authorizationEndpoint: "http://localhost:9001/authorize",
  tokenEndpoint: "http://localhost:9001/token",
};

// client information
const clients = [
  {
    client_id: "oauth-client-1",
    client_secret: "oauth-client-secret-1",
    redirect_uris: ["http://localhost:9000/callback"],
    scope: "foo bar",
  },
];

const codes = {};

const requests = {};

const getClient = (clientId) => {
  return clients.find(({ client_id }) => client_id == clientId);
};

app.get("/", function (req, res) {
  res.render("index", { clients: clients, authServer: authServer });
});

app.get("/authorize", function (req, res) {
  const client = getClient(req.query.client_id);
  console.log("authorize:", req.query);
  if (!client) {
    console.log("Unknown client %s", req.query.client_id);
    res.render("error", { error: "Unknown client" });
    return;
  } else if (!__.contains(client.redirect_uris, req.query.redirect_uri)) {
    console.log(
      "Mismatched redirect URI, expected %s got %s",
      client.redirect_uris,
      req.query.redirect_uri,
    );
    res.render("error", { error: "Invalid redirect URI" });
    return;
  } else {
    const rscope = req.query.scope ? req.query.scope.split(" ") : undefined;
    const cscope = client.scope ? client.scope.split(" ") : undefined;
    if (__.difference(rscope, cscope).length > 0) {
      // client asked for a scope it couldn't have
      const urlParsed = url.parse(req.query.redirect_uri);
      delete urlParsed.search; // this is a weird behavior of the URL library
      urlParsed.query = urlParsed.query || {};
      urlParsed.query.error = "invalid_scope";
      res.redirect(url.format(urlParsed));
      return;
    }

    const reqid = randomstring.generate(8);

    requests[reqid] = req.query;

    res.render("approve", { client: client, reqid: reqid, scope: rscope });
    return;
  }
});

app.post("/approve", function (req, res) {
  const reqid = req.body.reqid;
  const query = requests[reqid];
  console.log("approve:", reqid, query);
  delete requests[reqid];

  if (!query) {
    res.render("error", { error: "No matching authorization request" });
    return;
  }

  if (req.body.approve) {
    if (query.response_type == "code") {
      const code = randomstring.generate(8);
      const user = req.body.user;
      const scope = Object.keys(req.body)
        .filter((k) => k.startsWith("scope_"))
        .map((s) => s.slice("scope_".length));
      const client = getClient(query.client_id);
      const cscope = client.scope ? client.scope.split(" ") : undefined;
      if (__.difference(scope, cscope).length > 0) {
        // client asked for a scope it couldn't have
        const urlParsed = url.parse(query.redirect_uri);
        delete urlParsed.search; // this is a weird behavior of the URL library
        urlParsed.query = urlParsed.query || {};
        urlParsed.query.error = "invalid_scope";
        res.redirect(url.format(urlParsed));
        return;
      }

      // save the code and request for later
      codes[code] = {
        authorizationEndpointRequest: query,
        scope: scope,
        user: user,
      };

      const urlParsed = url.parse(query.redirect_uri);
      delete urlParsed.search; // this is a weird behavior of the URL library
      urlParsed.query = urlParsed.query || {};
      urlParsed.query.code = code;
      urlParsed.query.state = query.state;
      res.redirect(url.format(urlParsed));
      return;
    } else {
      // we got a response type we don't understand
      const urlParsed = url.parse(query.redirect_uri);
      delete urlParsed.search; // this is a weird behavior of the URL library
      urlParsed.query = urlParsed.query || {};
      urlParsed.query.error = "unsupported_response_type";
      res.redirect(url.format(urlParsed));
      return;
    }
  } else {
    // user denied access
    const urlParsed = url.parse(query.redirect_uri);
    delete urlParsed.search; // this is a weird behavior of the URL library
    urlParsed.query = urlParsed.query || {};
    urlParsed.query.error = "access_denied";
    res.redirect(url.format(urlParsed));
    return;
  }
});

app.post("/token", async function (req, res) {
  try {
    const auth = req.headers["authorization"];
    let clientId, clientSecret;
    if (auth) {
      const clientCredentials = Buffer.from(
        auth.slice("basic ".length),
        "base64",
      )
        .toString()
        .split(":");
      clientId = querystring.unescape(clientCredentials[0]);
      clientSecret = querystring.unescape(clientCredentials[1]);
    }
    const { client_id, client_secret, grant_type } = req.body;
    clientId = clientId ?? client_id;
    clientSecret = clientSecret ?? client_secret;

    if (!clientId) {
      console.log("Client attempted to authenticate with multiple methods");
      res.status(401).json({ error: "invalid_client" });
      return;
    }

    const client = getClient(clientId);
    if (!client) {
      console.log("Unknown client %s", clientId);
      res.status(401).json({ error: "invalid_client" });
      return;
    }

    if (client.client_secret != clientSecret) {
      console.log(
        "Mismatched client secret, expected %s got %s",
        client.client_secret,
        clientSecret,
      );
      res.status(401).json({ error: "invalid_client" });
      return;
    }
    if (grant_type == "authorization_code") {
      const code = codes[req.body.code];

      if (code) {
        delete codes[req.body.code]; // burn our code, it's been used
        if (code.authorizationEndpointRequest.client_id == clientId) {
          const access_token = randomstring.generate();
          let cscope = null;
          if (code.scope) {
            cscope = code.scope.join(" ");
          }
          await db.put("client_id", {
            access_token: access_token,
            client_id: clientId,
            scope: cscope,
          });
          /* nosql.insert({
            access_token: access_token,
            client_id: clientId,
            scope: cscope,
          }); */

          console.log("Issuing access token %s", access_token);
          console.log("with scope %s", cscope);

          const token_response = {
            access_token: access_token,
            token_type: "Bearer",
            scope: cscope,
          };

          res.status(200).json(token_response);
          console.log("Issued tokens for code %s", req.body.code);

          return;
        } else {
          console.log(
            "Client mismatch, expected %s got %s",
            code.authorizationEndpointRequest.client_id,
            clientId,
          );
          res.status(400).json({ error: "invalid_grant" });
          return;
        }
      } else {
        console.log("Unknown code, %s", req.body.code);
        res.status(400).json({ error: "invalid_grant" });
        return;
      }
    } else {
      console.log("Unknown grant type %s", req.body.grant_type);
      res.status(400).json({ error: "unsupported_grant_type" });
    }
  } catch (e) {}
});

app.get("/clients", async (req, res) => {
  const clients = await db.get("client_id");
  res.status(200).json(clients);
});

app.use("/", express.static("authorizationServer"));
// clear the database on startup
// nosql.clear();

const server = app.listen(9001, "localhost", function () {
  const { host, port } = server.address();
  console.log(
    "OAuth Authorization Server is listening at http://%s:%s",
    host,
    port,
  );
});
