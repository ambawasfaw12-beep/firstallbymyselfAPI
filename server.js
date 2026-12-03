import express from "express";
import logger from "./middleware/logger.js";
import { connectDB } from "./db/db.js";
import route from './route/movies.js'

const app = express()
const port = 3000

connectDB()
app.use(express.json())
app.use(logger)
app.use('/movie', route)

app.listen(port, () => {
    console.log(`Movie server is running on PORT ${port}`)
})