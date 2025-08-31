import mongoose, { Schema, Document } from "mongoose";

export type Provider = "local" | "google";

export interface IUser extends Document {
  name: string;
  dob?: string;
  email: string;
  provider: Provider;
  isVerified: boolean;
  googleId?: string;
  otpCode?: string;
  otpExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    dob: { type: String },
    email: { type: String, required: true, unique: true, index: true },
    provider: { type: String, enum: ["local", "google"], required: true, default: "local" },
    isVerified: { type: Boolean, default: false },
    googleId: String,
    otpCode: String,
    otpExpiresAt: Date
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", userSchema);
