import { Router } from 'express';
import { createTransfer, getTransfers } from '../controllers/transfers';
import { registerUser, loginUser } from '../controllers/users';

const router = Router();

// Transfer routes
router.post('/transfers', createTransfer);
router.get('/transfers', getTransfers);

// User routes
router.post('/users/register', registerUser);
router.post('/users/login', loginUser);

export default router;