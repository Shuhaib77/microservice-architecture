import express from "express";
import cors from "cors";
import { db } from "../../config/dbConfig.js";
import postRoute from "../routes/post/postRoute.js";
import tryCatch from "../middleware/tryCatch.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use('',tryCatch(postRoute));
db();
export default app;
