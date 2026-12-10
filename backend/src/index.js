import express from 'express' // change type in package.json to module to be able to use import express
import 'dotenv/config'
import { connectDB } from './lib/db.js'

import dns from "node:dns/promises";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

const app = express()
const PORT = process.env.PORT

app.listen(PORT, () => {
    connectDB()

    console.log("Server is up and running on PORT:", PORT)
})