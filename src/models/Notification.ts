import mongoose, { Schema, Document, Model } from 'mongoose';

export interface INotification extends Document {
    userId: mongoose.Types.ObjectId;
    message: string;
    type: 'INFO' | 'SUCCESS' | 'WARNING';
    isRead: boolean;
    relatedEntityId?: mongoose.Types.ObjectId;
    relatedEntityType?: 'Complaint' | 'Movement' | 'User';
    createdAt: Date;
    updatedAt: Date;
}

const NotificationSchema: Schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        message: { type: String, required: true },
        type: {
            type: String,
            enum: ['INFO', 'SUCCESS', 'WARNING'],
            default: 'INFO'
        },
        isRead: { type: Boolean, default: false },
        relatedEntityId: { type: Schema.Types.ObjectId },
        relatedEntityType: { type: String, enum: ['Complaint', 'Movement', 'User'] }
    },
    { timestamps: true }
);

const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);

export default Notification;
