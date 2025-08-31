import mongoose, { Schema, Document, Types } from "mongoose";

export interface INote extends Document {
  user: Types.ObjectId;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    content: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model<INote>("Note", noteSchema);
