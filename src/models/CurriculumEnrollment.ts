import mongoose, { Schema, type Model } from "mongoose";

export interface ICurriculumEnrollment {
  country: string;
  subject: string;
  level: string;
  category?: string;
  topic?: string;
  breakdown?: string;
  pricingPlan?: string;
  studentName: string;
  email: string;
  phone?: string;
  parentOrStudent?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CurriculumEnrollmentSchema =
  new Schema<ICurriculumEnrollment>(
    {
      country: {
        type: String,
        required: true,
        trim: true,
      },
      subject: {
        type: String,
        required: true,
        trim: true,
      },
      level: {
        type: String,
        required: true,
        trim: true,
      },
      category: {
        type: String,
        required: false,
        trim: true,
      },
      topic: {
        type: String,
        required: false,
        trim: true,
      },
      breakdown: {
        type: String,
        required: false,
        trim: true,
      },
      pricingPlan: {
        type: String,
        required: false,
        trim: true,
      },
      studentName: {
        type: String,
        required: true,
        trim: true,
      },
      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
      },
      phone: {
        type: String,
        required: false,
        trim: true,
      },
      parentOrStudent: {
        type: String,
        required: false,
        trim: true,
      },
      notes: {
        type: String,
        required: false,
        trim: true,
      },
    },
    {
      timestamps: true,
    },
  );

const CurriculumEnrollment: Model<ICurriculumEnrollment> =
  mongoose.models.CurriculumEnrollment ||
  mongoose.model<ICurriculumEnrollment>(
    "CurriculumEnrollment",
    CurriculumEnrollmentSchema,
  );

export default CurriculumEnrollment;