import express from 'express';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/user.routes';
import adminRoutes from './routes/admin.routes';
import storeRoutes from './routes/store.routes';
import ownerRoutes from './routes/owner.routes';

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use('/users',userRoutes);
app.use('/admin',adminRoutes);
app.use('/stores',storeRoutes);
app.use('/owner',ownerRoutes);

export default app;