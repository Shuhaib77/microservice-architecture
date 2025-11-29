import express from 'express'
import cors from 'cors'
import { db } from '../../config/dbConfig.js'
import authRoute from '../routes/auth/authRoute.js'
import postRoute from '../routes/post/postRoute.js'

const app=express()

app.use(cors())
app.use(express.json())
db()
app.use('',authRoute)
// app.use('/api',postRoute)

export default app