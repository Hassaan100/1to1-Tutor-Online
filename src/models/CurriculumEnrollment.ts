import mongoose, { Schema, type Model } from "mongoose";

export interface ICurriculumEnrollment {
  country: string;
  subject: string;
  level: string;
  topic: string;
  breakdown: string;
  studentName: string;
  email: string;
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

      topic: {
        type: String,
        required: true,
        trim: true,
      },

      breakdown: {
        type: String,
        required: true,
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