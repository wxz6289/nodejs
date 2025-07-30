import "dotenv/config";
import { config } from "dotenv";

const conf = config({ path: "./.dev.env" });
console.log(conf);
