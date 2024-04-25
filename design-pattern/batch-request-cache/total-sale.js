import { Level } from "level";

const db = new Level("sales", { valueEncoding: "json" });

export async function totalSales(product) {
  const current = Date.now();
  let sum = 0;
  for await (const [key, value] of db.iterator()) {
    if (value.product === product) {
      sum += value.amount;
    }
  }
  console.log(`totalSales(): ${sum},  took: ${Date.now() - current} ms`);
  return sum;
}
