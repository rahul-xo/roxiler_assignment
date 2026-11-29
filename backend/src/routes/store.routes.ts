import express from 'express'
import { listStores, rateStore } from '../controllers/store.controller';
import { verifyToken } from '../middlewares/verifyToken';
import { requireRole } from '../middlewares/requireRole';
import { validateRating } from '../middlewares/validateRating';

const storeRoutes=express.Router();

storeRoutes.get('/',verifyToken,requireRole(["USER"]),listStores);
storeRoutes.put('/:id/rating',verifyToken,requireRole(["USER"]),validateRating,rateStore);

export default storeRoutes;
