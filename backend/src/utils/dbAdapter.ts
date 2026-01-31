// Database adapter that supports both MongoDB and in-memory storage
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// In-memory storage
const store = {
    users: [] as any[],
    deals: [] as any[],
    claims: [] as any[]
};

let useMock = true;

export const setUseMock = (value: boolean) => {
    useMock = value;
};

export const isUsingMock = () => useMock;

const generateId = () => new mongoose.Types.ObjectId().toString();

// User operations
export const UserDB = {
    async create(data: { name: string; email: string; password: string }) {
        if (!useMock) {
            const User = (await import('../models/User')).default;
            return User.create(data);
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        
        const user = {
            _id: generateId(),
            id: '',
            name: data.name,
            email: data.email,
            password: hashedPassword,
            isVerified: false,
            role: 'user' as const,
            createdAt: new Date()
        };
        user.id = user._id;
        store.users.push(user);
        return user;
    },
    
    async findByEmail(email: string) {
        if (!useMock) {
            const User = (await import('../models/User')).default;
            return User.findOne({ email }).select('+password');
        }
        
        const user = store.users.find(u => u.email === email);
        if (user) {
            return {
                ...user,
                matchPassword: async (pwd: string) => bcrypt.compare(pwd, user.password)
            };
        }
        return null;
    },
    
    async findById(id: string) {
        if (!useMock) {
            const User = (await import('../models/User')).default;
            return User.findById(id).select('-password');
        }
        
        const user = store.users.find(u => u._id === id || u.id === id);
        if (user) {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        }
        return null;
    },
    
    async emailExists(email: string) {
        if (!useMock) {
            const User = (await import('../models/User')).default;
            return !!(await User.findOne({ email }));
        }
        return store.users.some(u => u.email === email);
    }
};

// Deal operations
export const DealDB = {
    async find() {
        if (!useMock) {
            const Deal = (await import('../models/Deal')).default;
            return Deal.find({});
        }
        return store.deals;
    },
    
    async findById(id: string) {
        if (!useMock) {
            const Deal = (await import('../models/Deal')).default;
            return Deal.findById(id);
        }
        return store.deals.find(d => d._id === id);
    },
    
    async deleteMany() {
        if (!useMock) {
            const Deal = (await import('../models/Deal')).default;
            return Deal.deleteMany({});
        }
        store.deals = [];
        return { deletedCount: 0 };
    },
    
    async insertMany(deals: any[]) {
        if (!useMock) {
            const Deal = (await import('../models/Deal')).default;
            return Deal.insertMany(deals);
        }
        
        const inserted = deals.map(d => ({
            _id: generateId(),
            ...d,
            slug: d.title.toLowerCase().split(' ').join('-'),
            createdAt: new Date()
        }));
        store.deals.push(...inserted);
        return inserted;
    }
};

// Claim operations
export const ClaimDB = {
    async create(data: { user: string; deal: string; status: string }) {
        if (!useMock) {
            const Claim = (await import('../models/Claim')).default;
            return Claim.create(data);
        }
        
        const claim = {
            _id: generateId(),
            ...data,
            claimedAt: new Date()
        };
        store.claims.push(claim);
        return claim;
    },
    
    async findOne(query: { user: string; deal: string }) {
        if (!useMock) {
            const Claim = (await import('../models/Claim')).default;
            return Claim.findOne(query);
        }
        return store.claims.find(c => c.user === query.user && c.deal === query.deal);
    },
    
    async findByUser(userId: string) {
        if (!useMock) {
            const Claim = (await import('../models/Claim')).default;
            return Claim.find({ user: userId }).populate('deal');
        }
        
        // Return claims with populated deals for mock
        return store.claims
            .filter(c => c.user === userId)
            .map(c => ({
                ...c,
                deal: store.deals.find(d => d._id === c.deal)
            }));
    }
};

// Seed data for mock database
export const seedMockData = async () => {
    if (!useMock) return;
    
    store.deals = [];
    
    const deals = [
        {
            _id: generateId(),
            title: 'AWS Activate',
            slug: 'aws-activate',
            description: '$10,000 in AWS credits for 2 years. Valid for new startups.',
            discountDetails: '$10,000 Credits',
            partnerName: 'AWS',
            category: 'Cloud',
            isLocked: true,
            createdAt: new Date()
        },
        {
            _id: generateId(),
            title: 'Notion Plus',
            slug: 'notion-plus',
            description: '6 months free of Notion Plus with AI. Organize your work beautifully.',
            discountDetails: '6 Months Free',
            partnerName: 'Notion',
            category: 'Productivity',
            isLocked: false,
            createdAt: new Date()
        },
        {
            _id: generateId(),
            title: 'HubSpot for Startups',
            slug: 'hubspot-for-startups',
            description: '90% off HubSpot in your first year. Valid for seed-stage startups.',
            discountDetails: '90% Off',
            partnerName: 'HubSpot',
            category: 'Marketing',
            isLocked: true,
            createdAt: new Date()
        },
        {
            _id: generateId(),
            title: 'Stripe Atlas',
            slug: 'stripe-atlas',
            description: '50% off Stripe Atlas incorporation. Setup your US company easily.',
            discountDetails: '50% Off',
            partnerName: 'Stripe',
            category: 'Finance',
            isLocked: false,
            createdAt: new Date()
        },
        {
            _id: generateId(),
            title: 'Mixpanel',
            slug: 'mixpanel',
            description: '$50,000 in credits for product analytics.',
            discountDetails: '$50k Credits',
            partnerName: 'Mixpanel',
            category: 'Analytics',
            isLocked: false,
            createdAt: new Date()
        }
    ];
    
    store.deals = deals;
    console.log('Mock database seeded with', deals.length, 'deals');
};

export { store };
