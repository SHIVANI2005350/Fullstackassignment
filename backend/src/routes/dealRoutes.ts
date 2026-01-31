import express from 'express';
import { getDeals, getDeal } from '../controllers/dealController';

const router = express.Router();

router.get('/', getDeals);
router.get('/:id', getDeal);

export default router;
