import express from 'express'
import { getDashboard } from '../controllers/owner.controller';
import { verifyToken } from '../middlewares/verifyToken';
import { requireRole } from '../middlewares/requireRole';

const ownerRoutes=express.Router();

ownerRoutes.get('/dashboard',verifyToken,requireRole(["STORE_OWNER"]),getDashboard);

export default ownerRoutes;
