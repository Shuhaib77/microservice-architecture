import express from 'express'
import tryCatch from '../../middleware/tryCatch.js'
import { addPoast } from '../../controller/posts/post.js'
import uploadImage from '../../utils/multer.js'


const postRoute=express.Router()

postRoute.post('/post/:user_id',uploadImage,tryCatch(addPoast))


export default postRoute