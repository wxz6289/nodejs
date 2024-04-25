import { createServer } from "http";
// import { totalSales } from './total-sale.js';
import { totalSales } from "./total-batch.js";
// import { totalSales } from './total-batch-cache.js'

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const product = url.searchParams.get("product");
  console.log(`Processing query: ${url.search}`);
  const sum = await totalSales(product);

  res.setHeader("Content-Type", "application/json");
  res.writeHead(200);
  res.end(
    JSON.stringify({
      product,
      sum,
    }),
  );
}).listen(8888, () => console.log(`Server started at http://localhost:8888`));
