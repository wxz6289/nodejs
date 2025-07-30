import * as cheerio from "cheerio";

console.log(cheerio.fromURL);

const $ = await cheerio.fromURL(
  "https://www.zhipin.com/web/geek/job?query=%E5%89%8D%E7%AB%AF&city=101210100",
);

console.log($.text());
