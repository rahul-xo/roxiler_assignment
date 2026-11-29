import express from 'express'
import { getDashboard, addUser, addStore, listUsers, listStores, getUserDetails } from '../controllers/admin.controller';
import { verifyToken } from '../middlewares/verifyToken';
import { requireRole } from '../middlewares/requireRole';
import { validateAdminUser } from '../middlewares/validateAdminUser';
import { validateStore } from '../middlewares/validateStore';

const adminRoutes=express.Router();

adminRoutes.get('/dashboard',verifyToken,requireRole(["ADMIN"]),getDashboard);
adminRoutes.get('/users',verifyToken,requireRole(["ADMIN"]),listUsers);
adminRoutes.get('/users/:id',verifyToken,requireRole(["ADMIN"]),getUserDetails);
adminRoutes.post('/users',verifyToken,requireRole(["ADMIN"]),validateAdminUser,addUser);
adminRoutes.get('/stores',verifyToken,requireRole(["ADMIN"]),listStores);
adminRoutes.post('/stores',verifyToken,requireRole(["ADMIN"]),validateStore,addStore);

export default adminRoutes;
