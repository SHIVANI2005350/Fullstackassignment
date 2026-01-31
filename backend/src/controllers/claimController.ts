import { Request, Response, NextFunction } from 'express';
import { ClaimDB, DealDB } from '../utils/dbAdapter';

// @desc    Claim a deal
// @route   POST /api/claims
// @access  Private
export const claimDeal = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { dealId } = req.body;

        // @ts-ignore
        const user = req.user;

        const deal = await DealDB.findById(dealId);

        if (!deal) {
            return res.status(404).json({ message: 'Deal not found' });
        }

        // Check if deal is locked and user is verified
        if (deal.isLocked && !user.isVerified) {
            return res.status(403).json({ message: 'This deal is locked. Please verify your account to claim.' });
        }

        // Check if user already claimed
        const existingClaim = await ClaimDB.findOne({ user: user._id, deal: dealId });
        if (existingClaim) {
            return res.status(400).json({ message: 'You have already claimed this deal' });
        }

        const claim = await ClaimDB.create({
            user: user._id,
            deal: dealId,
            status: 'approved' // Auto-approve for better UX
        });

        return res.status(201).json(claim);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user claims
// @route   GET /api/claims
// @access  Private
export const getMyClaims = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // @ts-ignore
        const claims = await ClaimDB.findByUser(req.user._id);
        return res.status(200).json(claims);
    } catch (error) {
        next(error);
    }
};
