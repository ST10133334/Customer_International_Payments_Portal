import express from 'express';
import authController from '../controllers/authController.js';
import { validateSignup, validateLogin } from '../middleware/validator.js';

const router = express.Router();

//Add a base route
router.post('/signup', validateSignup, authController.signup);
router.post('/login', validateLogin, authController.login);


export default router;