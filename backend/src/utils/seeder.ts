import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Deal from '../models/Deal';
import connectDB from '../config/db';

dotenv.config();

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

const importData = async () => {
    try {
        await connectDB();
        
        await Deal.deleteMany();

        await Deal.insertMany(deals);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();
        
        await Deal.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
