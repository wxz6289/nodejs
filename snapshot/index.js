#!/usr/bin/env node
import { program } from "commander";
import puppeteer from "puppeteer";

program
  .version("0.0.1")
  .option("-s, --source [website]", "Source website")
  .option("-f, --file [filename]", "Filename")
  .parse(process.argv);

console.log("capturing screenshot ...");
const options = program.opts();
console.log(program.opts());
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto(options.source);
await page.screenshot({ path: options.file });
await browser.close();
console.log(`captured screenshot at ${options.file}`);
