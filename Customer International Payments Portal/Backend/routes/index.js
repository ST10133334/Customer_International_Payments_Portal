import express from 'express';
import authRoutes from './authRoutes.js'
import paymentsRoute from './paymentsRoute.js'
import userRoutes from './userRoutes.js'

const router = express.Router();

//Add a base route
router.use('/auth', authRoutes);
router.use('/payments', paymentsRoute);
router.use('/users', userRoutes);

export default router;