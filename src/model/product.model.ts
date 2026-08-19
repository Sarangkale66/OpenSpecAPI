import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IProduct {
  title: string;
  description: string;
  price: number;
  category: string;
  stock?: number | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export type CreateProductInput = {
  title: string;
  description: string;
  price: number;
  category: string;
  stock?: number | undefined;
};

export type UpdateProductInput = {
  title?: string | undefined;
  description?: string | undefined;
  price?: number | undefined;
  category?: string | undefined;
  stock?: number | undefined;
};

export interface IProductDocument extends IProduct, Document {}

const productSchema = new Schema<IProductDocument>(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, "Product stock is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const ProductModel: Model<IProductDocument> =
  mongoose.models.Product || mongoose.model<IProductDocument>("Product", productSchema);

export default ProductModel;
