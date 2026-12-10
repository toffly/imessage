import express from "express"; // change type in package.json to module to be able to use import express
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./lib/db.js";
import { clerkMiddleware } from "@clerk/express";

import dns from "node:dns/promises";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

const app = express();
const PORT = process.env.PORT;
const FRONTEND_RUL = process.env.FRONTEND_RUL;

app.use(express.json);
app.use(cors({ origin: FRONTEND_RUL, credential: true }));
app.use(clerkMiddleware());

app.listen(PORT, () => {
  connectDB();

  console.log("Server is up and running on PORT:", PORT);
});
