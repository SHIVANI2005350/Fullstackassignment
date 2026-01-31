import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    slug: {
        type: String,
        unique: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    discountDetails: {
        type: String,
        required: [true, 'Please add discount details']
    },
    partnerName: {
        type: String,
        required: true
    },
    partnerLogoUrl: {
        type: String,
        default: 'no-photo.jpg'
    },
    category: {
        type: String,
        required: true,
        enum: ['Cloud', 'Marketing', 'Analytics', 'Productivity', 'Finance', 'Other']
    },
    isLocked: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create slug from name
dealSchema.pre('save', function (next) {
    // @ts-ignore
    this.slug = this.title.toLowerCase().split(' ').join('-');
    next();
});

export default mongoose.model('Deal', dealSchema);
