import express from "express";
import { registerUser } from "../controller/registeController.js";

const reisterRoute = express.Router()

reisterRoute.post('/', registerUser)

export default reisterRoute