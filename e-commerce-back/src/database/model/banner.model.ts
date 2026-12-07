import mongoose, { Document, Schema } from "mongoose";

export interface IHomeBanner extends Document {
  name: string;
  altText?: string | null;
  imageURL?: string | null;
  sortOrder: number;
  addedByEmail: string;
  isActive: boolean;
}

const bannerSchema = new Schema<IHomeBanner>(
  {
    name: { type: String, required: true },
    altText: { type: String, default: null },
    imageURL: { type: String, default: null },
    sortOrder: { type: Number, default: 0, min: 0 },
    addedByEmail: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const bannerModel = mongoose.model<IHomeBanner>("HomeBanner", bannerSchema);
