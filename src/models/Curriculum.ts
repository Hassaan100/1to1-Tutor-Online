import mongoose, { Document, Model, Schema } from "mongoose";

export interface ICurriculumTopic {
  code?: string;
  name: string;
  description?: string;
}

export interface ICurriculumCategory {
  categoryName: string;
  topics: ICurriculumTopic[];
}

export interface ICurriculumLevel {
  levelNumber: string;
  levelLabel: string;
  levelSlug: string;
  shortCode?: string;
  description?: string;
  categories: ICurriculumCategory[];
}

export interface ICurriculumDocument extends Document {
  countryCode: string;
  countryName: string;
  subjectSlug: string;
  subjectName: string;
  systemLabel: string; // "Year" or "Grade"
  description?: string;
  levels: ICurriculumLevel[];
  createdAt: Date;
  updatedAt: Date;
}

const TopicSchema = new Schema<ICurriculumTopic>(
  {
    code: { type: String, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
  },
  { _id: false }
);

const CategorySchema = new Schema<ICurriculumCategory>(
  {
    categoryName: { type: String, required: true, trim: true },
    topics: { type: [TopicSchema], default: [] },
  },
  { _id: false }
);

const LevelSchema = new Schema<ICurriculumLevel>(
  {
    levelNumber: { type: String, required: true, trim: true },
    levelLabel: { type: String, required: true, trim: true },
    levelSlug: { type: String, required: true, trim: true },
    shortCode: { type: String, trim: true },
    description: { type: String, trim: true },
    categories: { type: [CategorySchema], default: [] },
  },
  { _id: false }
);

const CurriculumSchema = new Schema<ICurriculumDocument>(
  {
    countryCode: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    countryName: {
      type: String,
      required: true,
      trim: true,
    },
    subjectSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    subjectName: {
      type: String,
      required: true,
      trim: true,
    },
    systemLabel: {
      type: String,
      default: "Grade",
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    levels: {
      type: [LevelSchema],
      default: [],
    },
  },
  { timestamps: true }
);

// Compound unique index so each country + subject has one document
CurriculumSchema.index({ countryCode: 1, subjectSlug: 1 }, { unique: true });

const Curriculum: Model<ICurriculumDocument> =
  mongoose.models.Curriculum ||
  mongoose.model<ICurriculumDocument>("Curriculum", CurriculumSchema);

export default Curriculum;
