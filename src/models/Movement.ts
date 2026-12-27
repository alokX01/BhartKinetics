import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMovement extends Document {
    title: string;
    description: string;
    ngoId: mongoose.Types.ObjectId;
    participants: mongoose.Types.ObjectId[];
    date: Date;
    location: string;
    status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
    createdAt: Date;
    updatedAt: Date;
}

const MovementSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        ngoId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        participants: [{ type: Schema.Types.ObjectId, ref: 'User' }],
        date: { type: Date, required: true },
        location: { type: String, required: true },
        status: {
            type: String,
            enum: ['UPCOMING', 'ONGOING', 'COMPLETED'],
            default: 'UPCOMING'
        }
    },
    { timestamps: true }
);

const Movement: Model<IMovement> = mongoose.models.Movement || mongoose.model<IMovement>('Movement', MovementSchema);

export default Movement;
