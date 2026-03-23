import mongoose, { Document, Schema } from 'mongoose';

export interface IReview {
  _id?: mongoose.Types.ObjectId;
  author: string;
  rating: number;
  body: string;
  verified: boolean;
  createdAt: Date;
}

export interface IProduct extends Document {
  slug: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  amazonUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  category?: string;
  tags: string[];
  inStock: boolean;
  featured: boolean;
  reviews: IReview[];
}

const ReviewSchema = new Schema<IReview>(
  {
    author: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    body: { type: String, required: true },
    verified: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    amazonUrl: { type: String },
    videoUrl: { type: String },
    imageUrl: { type: String },
    category: { type: String },
    tags: { type: [String], default: [] },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    reviews: { type: [ReviewSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>('Product', ProductSchema);
