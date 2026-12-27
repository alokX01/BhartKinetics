import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IComplaint extends Document {
    citizenId: mongoose.Types.ObjectId;
    assignedNGOId?: mongoose.Types.ObjectId;

    category: 'GARBAGE' | 'POTHOLE' | 'WATER_LOGGING' | 'POLLUTION' | 'OTHER';
    title: string;
    description: string;

    location: {
        lat: number;
        lng: number;
        address: string;
    };

    status: 'PENDING' | 'ACCEPTED' | 'RESOLVED' | 'REJECTED';

    images: {
        before: string; // URL
        after?: string; // URL
    };

    appreciationCount: number;

    createdAt: Date;
    updatedAt: Date;
}

const ComplaintSchema: Schema = new Schema(
    {
        citizenId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        assignedNGOId: { type: Schema.Types.ObjectId, ref: 'User' },

        category: {
            type: String,
            enum: ['GARBAGE', 'POTHOLE', 'WATER_LOGGING', 'POLLUTION', 'STREETLIGHT', 'OTHER'],
            required: true
        },
        title: { type: String, required: true },
        description: { type: String, required: true },

        location: {
            lat: { type: Number, required: true },
            lng: { type: Number, required: true },
            address: { type: String, required: true },
        },

        status: {
            type: String,
            enum: ['PENDING', 'ACCEPTED', 'RESOLVED', 'REJECTED'],
            default: 'PENDING'
        },

        images: {
            before: { type: String, required: true },
            after: { type: String },
        },

        appreciationCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Complaint: Model<IComplaint> = mongoose.models.Complaint || mongoose.model<IComplaint>('Complaint', ComplaintSchema);

export default Complaint;
