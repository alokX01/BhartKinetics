import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    phone?: string;
    password?: string;
    googleId?: string;
    avatar?: string;
    role: 'CITIZEN' | 'NGO' | 'ADMIN';

    // NGO Specific Fields
    isVerified?: boolean;
    serviceAreas?: string[];

    // Gamification & Relations
    points: number;
    badges: string[];
    movementsJoined?: mongoose.Types.ObjectId[];

    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String },
        password: { type: String },
        googleId: { type: String },
        avatar: { type: String },
        role: {
            type: String,
            enum: ['CITIZEN', 'NGO', 'ADMIN'],
            default: 'CITIZEN'
        },

        // NGO Details
        isVerified: { type: Boolean, default: false },
        serviceAreas: [{ type: String }],

        // Citizen gamification & Movements
        points: { type: Number, default: 0 },
        badges: [{ type: String }],
        movementsJoined: [{ type: Schema.Types.ObjectId, ref: 'Movement' }]
    },
    { timestamps: true }
);

// Delete cached model to force recompilation with updated schema
if (mongoose.models.User) {
    delete mongoose.models.User;
}

const User: Model<IUser> = mongoose.model<IUser>('User', UserSchema);

export default User;
