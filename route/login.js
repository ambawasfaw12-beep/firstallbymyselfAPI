import express from "express";
import { loginUser } from "../controller/loginControler.js";

const loginRoute = express.Router()

loginRoute.post('/', loginUser)

export default loginRoute