import express from 'express'
import { loginUser, registerUser, logoutUser, getMe, changePassword } from '../controllers/users.controller';
import { validateRegister } from '../middlewares/validateRegister';
import { validateChangePassword } from '../middlewares/validateChangePassword';
import { verifyToken } from '../middlewares/verifyToken';

const userRoutes=express.Router();

userRoutes.post('/register',validateRegister,registerUser);
userRoutes.post('/login',loginUser);
userRoutes.post('/logout',logoutUser);
userRoutes.get('/me',verifyToken,getMe);
userRoutes.put('/change-password',verifyToken,validateChangePassword,changePassword);
export default userRoutes;