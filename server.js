import express from "express";
import logger from "./middleware/logger.js";
import { connectDB } from "./db/db.js";
import route from './route/movies.js'
import reisterRoute from "./route/register.js";
import loginRoute from "./route/login.js";

const app = express()
const port = 3000

connectDB()
app.use(express.json())
app.use(logger)
app.use('/movie', route)
app.use('/register', reisterRoute)
app.use('/login', loginRoute)

app.listen(port, () => {
    console.log(`Movie server is running on PORT ${port}`)
})