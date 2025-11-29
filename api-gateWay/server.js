import express from 'express'
import { createProxyMiddleware } from "http-proxy-middleware";
const app= express()


app.use('/api/auth',createProxyMiddleware({
    target:"http://localhost:4001",
    changeOrigin:true

}))


app.use('/api/post',createProxyMiddleware({
    target:"http://localhost:4002",
    changeOrigin:true

}))



app.listen(4000, () => {
  console.log("API Gateway running on http://localhost:4000");
});