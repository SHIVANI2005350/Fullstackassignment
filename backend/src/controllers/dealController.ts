import { Request, Response, NextFunction } from 'express';
import { DealDB } from '../utils/dbAdapter';

// @desc    Get all deals
// @route   GET /api/deals
// @access  Public
export const getDeals = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const deals = await DealDB.find();
        return res.status(200).json(deals);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single deal
// @route   GET /api/deals/:id
// @access  Public
export const getDeal = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = typeof req.params.id === 'string' ? req.params.id : req.params.id[0];
        const deal = await DealDB.findById(id);

        if (!deal) {
            return res.status(404).json({ message: 'Deal not found' });
        }

        return res.status(200).json(deal);
    } catch (error) {
        next(error);
    }
};
