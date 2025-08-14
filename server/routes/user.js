import express from 'express'
import { login, signup } from '../controller/user.js';
import upload from '../middleware/upload.js';
const UserRouter = express.Router();


UserRouter.post('/signup',upload.single("profilePicture"),signup)
UserRouter.post('/login',login)


export default UserRouter;