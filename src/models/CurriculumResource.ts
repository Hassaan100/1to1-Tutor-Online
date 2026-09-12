import mongoose, { Document, Model, Schema } from "mongoose";

export type ResourceKind = "pdf" | "book" | "video";

export interface ResourceReview {
  name: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface CurriculumResourceDocument extends Document {
  title: string;
  description?: string;
  kind: ResourceKind;
  url: string;
  coverUrl?: string;
  country: string;
  subject: string;
  level: string;
  reviews: ResourceReview[];
  createdAt: Date;
}

const reviewSchema = new Schema<ResourceReview>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { timestamps: true, _id: true },
);

const resourceSchema = new Schema<CurriculumResourceDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    kind: { type: String, enum: ["pdf", "book", "video"], required: true },
    url: { type: String, required: true, trim: true },
    coverUrl: { type: String, trim: true },
    country: { type: String, required: true, index: true },
    subject: { type: String, required: true, index: true },
    level: { type: String, required: true, index: true },
    reviews: { type: [reviewSchema], default: [] },
  },
  { timestamps: true },
);

const CurriculumResource: Model<CurriculumResourceDocument> =
  mongoose.models.CurriculumResource || mongoose.model<CurriculumResourceDocument>("CurriculumResource", resourceSchema);

export default CurriculumResource;
