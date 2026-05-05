declare const self: ServiceWorkerGlobalScope;

import { Hono } from "hono";
import { handle, fire } from "hono/service-worker";

const app = new Hono();

app.basePath("/sw");
app.get("/", (c) => c.text("Hello from Service Worker!"));

self.addEventListener("fetch", handle(app));
// fire(app);
