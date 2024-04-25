import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const DBURL = process.env.DBURL;
console.log("process:", process.env.DBURL);
const db = await mongoose.connect(DBURL);
export default db;
