import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IComment extends Document {
    userId: mongoose.Types.ObjectId;
    complaintId: mongoose.Types.ObjectId;
    text: string;
    createdAt: Date;
    updatedAt: Date;
}

const CommentSchema: Schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        complaintId: { type: Schema.Types.ObjectId, ref: 'Complaint', required: true },
        text: { type: String, required: true },
    },
    { timestamps: true }
);

const CommentModel: Model<IComment> = mongoose.models.Comment || mongoose.model<IComment>('Comment', CommentSchema);

export default CommentModel;
