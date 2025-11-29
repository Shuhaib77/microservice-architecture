import app from "./src/app/app.js";
import dotenv from "dotenv";
dotenv.config()

app.listen(process.env.PORT,()=>{
    console.log(`server running http://localhost:${process.env.PORT}`);
    
})