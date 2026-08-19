import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password?: string | undefined;
  role?: ("admin" | "user") | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export type UpdateUserInput = {
  name?: string | undefined;
  email?: string | undefined;
  password?: string | undefined;
  role?: ("admin" | "user") | undefined;
};

export interface IUserDocument extends IUser, Document {}

const userSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

export const UserModel: Model<IUserDocument> =
  mongoose.models.User || mongoose.model<IUserDocument>("User", userSchema);

export default UserModel;
