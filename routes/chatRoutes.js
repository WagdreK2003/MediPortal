import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { history } from '../controllers/chatController.js';

const router = Router();

// Get chat history with a specific user
router.get('/history/:otherId', protect, history);

export default router;