import { totalSales as totalSalesRaw } from "./total-sale.js";

const CACHE_TTL = 30 * 1000;
const cache = new Map();

export function totalSales(product) {
  if (cache.has(product)) {
    return cache.get(product);
  }
  const resultPromise = totalSalesRaw(product);
  cache.set(product, resultPromise);

  resultPromise.then(
    () => {
      setTimeout(() => {
        cache.delete(product);
      }, CACHE_TTL);
    },
    (error) => {
      cache.delete(product);
      throw error;
    },
  );

  return resultPromise;
}
