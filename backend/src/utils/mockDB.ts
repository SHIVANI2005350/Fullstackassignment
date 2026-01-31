// Simple in-memory database mock for testing when MongoDB is not available
import mongoose from 'mongoose';

// Store for in-memory data
const inMemoryDB: {
    users: any[];
    deals: any[];
    claims: any[];
} = {
    users: [],
    deals: [],
    claims: []
};

let idCounter = 1;

const generateId = () => {
    return new mongoose.Types.ObjectId().toString();
};

// User mock methods
export const mockUser = {
    create: async (data: any) => {
        const user = {
            _id: generateId(),
            id: generateId(),
            ...data,
            isVerified: data.isVerified || false,
            role: data.role || 'user',
            createdAt: new Date()
        };
        inMemoryDB.users.push(user);
        return user;
    },
    findOne: async (query: any) => {
        let user = inMemoryDB.users.find(u => {
            if (query.email) return u.email === query.email;
            if (query._id) return u._id === query._id;
            return false;
        });
        
        // Simulate .select('+password') behavior
        if (user) {
            const result = { ...user };
            result.matchPassword = async (pwd: string) => user.password === pwd;
            return result;
        }
        return null;
    },
    findById: async (id: string) => {
        const user = inMemoryDB.users.find(u => u._id === id || u.id === id);
        if (user) {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        }
        return null;
    }
};

// Deal mock methods
export const mockDeal = {
    create: async (data: any) => {
        const deal = {
            _id: generateId(),
            ...data,
            slug: data.title.toLowerCase().split(' ').join('-'),
            createdAt: new Date()
        };
        inMemoryDB.deals.push(deal);
        return deal;
    },
    find: async () => inMemoryDB.deals,
    findById: async (id: string) => inMemoryDB.deals.find(d => d._id === id),
    deleteMany: async () => {
        inMemoryDB.deals = [];
        return { deletedCount: inMemoryDB.deals.length };
    },
    insertMany: async (deals: any[]) => {
        const inserted = deals.map(d => ({
            _id: generateId(),
            ...d,
            slug: d.title.toLowerCase().split(' ').join('-'),
            createdAt: new Date()
        }));
        inMemoryDB.deals.push(...inserted);
        return inserted;
    }
};

// Claim mock methods
export const mockClaim = {
    create: async (data: any) => {
        const claim = {
            _id: generateId(),
            ...data,
            claimedAt: new Date()
        };
        inMemoryDB.claims.push(claim);
        return claim;
    },
    findOne: async (query: any) => {
        return inMemoryDB.claims.find(c => 
            c.user === query.user && c.deal === query.deal
        );
    },
    find: async (query: any) => {
        const claims = inMemoryDB.claims.filter(c => c.user === query.user);
        // Simulate populate
        return {
            populate: () => claims.map(c => ({
                ...c,
                deal: inMemoryDB.deals.find(d => d._id === c.deal)
            }))
        };
    }
};

export const seedDatabase = async () => {
    const deals = [
        {
            title: 'AWS Activate',
            description: '$10,000 in AWS credits for 2 years. Valid for new startups.',
            discountDetails: '$10,000 Credits',
            partnerName: 'AWS',
            category: 'Cloud',
            isLocked: true,
        },
        {
            title: 'Notion Plus',
            description: '6 months free of Notion Plus with AI. Organize your work beautifully.',
            discountDetails: '6 Months Free',
            partnerName: 'Notion',
            category: 'Productivity',
            isLocked: false,
        },
        {
            title: 'HubSpot for Startups',
            description: '90% off HubSpot in your first year. Valid for seed-stage startups.',
            discountDetails: '90% Off',
            partnerName: 'HubSpot',
            category: 'Marketing',
            isLocked: true,
        },
        {
            title: 'Stripe Atlas',
            description: '50% off Stripe Atlas incorporation. Setup your US company easily.',
            discountDetails: '50% Off',
            partnerName: 'Stripe',
            category: 'Finance',
            isLocked: false,
        },
        {
            title: 'Mixpanel',
            description: '$50,000 in credits for product analytics.',
            discountDetails: '$50k Credits',
            partnerName: 'Mixpanel',
            category: 'Analytics',
            isLocked: false,
        },
    ];

    await mockDeal.deleteMany();
    await mockDeal.insertMany(deals);
    console.log('In-memory database seeded!');
};

export const isUsingMockDB = () => {
    return true; // Always using mock for this demo
};

export { inMemoryDB };
