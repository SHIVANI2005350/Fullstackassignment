import express from 'express';
import { claimDeal, getMyClaims } from '../controllers/claimController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, claimDeal);
router.get('/', protect, getMyClaims);

export default router;
