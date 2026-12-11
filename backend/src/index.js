import express from "express"; // change type in package.json to module to be able to use import express
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./lib/db.js";
import { clerkMiddleware } from "@clerk/express";
import fs from 'fs'
import path from "path";

import dns from "node:dns/promises";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

const app = express();
const PORT = process.env.PORT;
const FRONTEND_RUL = process.env.FRONTEND_RUL;

const publicDir = path.join(process.cwd(), "public")

app.use(express.json);
app.use(cors({ origin: FRONTEND_RUL, credential: true }));
app.use(clerkMiddleware());

if(fs.existsSync(publicDir)) {
  app.use(express.static(publicDir))

  app.get("/{*any"),(req,res,next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err))
  }
}

app.listen(PORT, () => {
  connectDB();

  console.log("Server is up and running on PORT:", PORT);
});
