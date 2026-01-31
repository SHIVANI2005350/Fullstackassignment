import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import { errorHandler } from './middleware/errorMiddleware';
import authRoutes from './routes/authRoutes';
import dealRoutes from './routes/dealRoutes';
import claimRoutes from './routes/claimRoutes';
import { seedMockData, setUseMock } from './utils/dbAdapter';

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/claims', claimRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', mode: 'in-memory' });
});

// Error handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    let mongoConnected = false;
    
    try {
        // Try to connect to MongoDB
        await connectDB();
        console.log('MongoDB connected');
        setUseMock(false);
        mongoConnected = true;
    } catch (err) {
        console.log('MongoDB connection failed, using in-memory database');
        setUseMock(true);
        // Seed the in-memory database
        await seedMockData();
    }
    
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
        console.log(`Database mode: ${mongoConnected ? 'MongoDB' : 'In-Memory'}`);
    });
};

startServer();
