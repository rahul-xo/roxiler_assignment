import express from 'express'
import { loginUser, registerUser } from '../controllers/users.controller';
import { validateRegister } from '../middlewares/validateRegister';

const userRoutes=express.Router();

userRoutes.post('/register',validateRegister,registerUser);
userRoutes.post('/login',loginUser);
export default userRoutes;