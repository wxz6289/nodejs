import * as cheerio from "cheerio";
const $ = cheerio.load(
  '<h2 class="title">Hello world <span class="subtitle">Python</span></h2>',
);
console.log($.text());
console.log($("h2.title").text());
$("h2.title").find(".subtitle").text("Hi boy!");
console.log($("h2.title").find(".subtitle").text());
$("h2").after("<h3>How are you?</h3>");
console.log($.text());

// console.log(cheerio);
