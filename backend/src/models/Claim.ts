import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    deal: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Deal',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    claimedAt: {
        type: Date,
        default: Date.now
    }
});

// Prevent multiple claims for same deal by same user
claimSchema.index({ user: 1, deal: 1 }, { unique: true });

export default mongoose.model('Claim', claimSchema);
