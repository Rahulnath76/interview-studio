import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  image?: string;
  provider: "credentials" | "google";
  resumeText?: string;
  resumeFileName?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    email: { 
        type: String, 
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: { 
        type: String, 
    },
    provider: {
        type: String,
        enum: ["credentials", "google"],
        required: true
    },
    resumeText: {
        type: String
    },
    resumeFileName: {
        type: String
    }
  },
  { timestamps: true }
);

const User = 
    mongoose.models.User ||
    mongoose.model<IUser>("User", UserSchema);

export default User;
