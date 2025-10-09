import express from 'express';
import userController from '../controllers/userController.js';
import auth from '../middleware/auth.js';
import requireAdmin from '../middleware/rbac.js';
import { validateUserUpdate } from '../middleware/validator.js';

const router = express.Router();

router.use(auth);

// Authenticated route
router.get('/me', userController.getMe);
router.put('/me', validateUserUpdate, userController.updateMe);

// Admin authenticated route
router.get('/', requireAdmin, userController.getAllUsers);
router.get('/:id', requireAdmin, userController.getUserById);
router.delete('/:id', requireAdmin, userController.deleteUserById);

// Super Admin authenticated route
router.put('/:id/promote', requireAdmin, userController.promoteUserToAdmin);
router.put('/:id/demote', requireAdmin, userController.demoteAdminToUser);

export default router;