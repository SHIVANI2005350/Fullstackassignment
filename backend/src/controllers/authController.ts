import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserDB } from '../utils/dbAdapter';

// Generate JWT
const generateToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET as string, {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please add all fields' });
        }

        // Check if user exists
        const userExists = await UserDB.emailExists(email);

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user
        const user = await UserDB.create({
            name,
            email,
            password,
        });

        if (user) {
            return res.status(201).json({
                _id: user._id || user.id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified,
                token: generateToken(user._id || user.id),
            });
        } else {
            return res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        // Check for user email
        const user = await UserDB.findByEmail(email);

        if (user && (await user.matchPassword(password))) {
            return res.json({
                _id: user._id || user.id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified,
                token: generateToken(user._id || user.id),
            });
        } else {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // @ts-ignore
        const { _id, name, email, isVerified } = req.user;

        return res.status(200).json({
            id: _id,
            name,
            email,
            isVerified,
        });
    } catch (error) {
        next(error);
    }
};
