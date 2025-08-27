import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { iceServers } from '../controllers/videoController.js';

const router = Router();

// Return STUN/TURN config for WebRTC
router.get('/ice', protect, iceServers);

export default router;