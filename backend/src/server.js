import express from 'express' // change type in package.json to module to be able to use import express
import 'dotenv/config'

const app = express()
const port = process.env.PORT

app.listen(port, () => console.log(`Server is up and running on port ${port}`))