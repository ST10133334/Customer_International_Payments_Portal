import express from 'express';
import authController from '../controllers/authController.js';

const router = express.Router();

//Add a base route
router.post('/login', authController.login);
router.post('/signup', authController.signup);



export default router;