import express from "express";
import { login, register } from "../../controller/auth/auth.js";
import tryCatch from "../../middleware/tryCatch.js";

const authRoute = express.Router();

authRoute.post("/register", tryCatch(register));
authRoute.post("/login", tryCatch(login));


export default authRoute
