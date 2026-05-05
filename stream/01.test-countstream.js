import CountStream from "./01.countstream.js";
import http from "http";
import https from "https";
import { URL } from "url";
const cs = new CountStream("stream");

function getWithRedirectStream(requestUrl, maxRedirects = 5) {
  return new Promise((resolve, reject) => {
    function request(currentUrl, redirects) {
      const { protocol } = new URL(currentUrl);
      const lib = protocol === "https:" ? https : http;
      lib
        .get(currentUrl, (res) => {
          if (
            res.statusCode >= 300 &&
            res.statusCode < 400 &&
            res.headers.location &&
            redirects < maxRedirects
          ) {
            request(res.headers.location, redirects + 1);
          } else {
            resolve(res);
          }
        })
        .on("error", reject);
    }

    request(requestUrl, 0);
  });
}

getWithRedirectStream("https://nodejs.org/docs/latest/api/stream.html")
  .then((res) => {
    res.pipe(cs);
  })
  .catch((error) => {
    console.error("Error:", error);
  });

cs.on("total", (count) => {
  console.log("count", count);
});
