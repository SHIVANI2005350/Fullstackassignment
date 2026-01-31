import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { UserDB } from '../utils/dbAdapter';

export interface AuthRequest extends Request {
    user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);

            // Get user from the token
            req.user = await UserDB.findById(decoded.id);

            return next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const verified = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user && req.user.isVerified) {
        next();
    } else {
        res.status(403).json({ message: 'Access denied: User not verified' });
    }
}
