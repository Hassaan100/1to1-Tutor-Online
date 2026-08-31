import mongoose, { Schema, Document, Model } from "mongoose";

// Ye interface batata hai ke ek TutorApplication document mai kaunse fields hain
export interface ITutorApplication extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country?: string;
  city?: string;
  gender?: string;
  nationality?: string;
  subjects: string[];
  qualification?: string;
  experienceYears?: string;
  experienceDetails?: string;
  introduction?: string;
  coverLetter?: string;
  availability?: string;
  preferredTime?: string;
  teachingTimeZone?: string;
  videoUrl?: string;
  profileImageName?: string;
  cvFileName?: string;
}

const tutorSchema = new Schema<ITutorApplication>(
  {
    firstName: String,
    lastName: String,

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    country: String,
    city: String,
    gender: String,
    nationality: String,

    subjects: [String],

    qualification: String,
    experienceYears: String,
    experienceDetails: String,
    introduction: String,
    coverLetter: String,

    availability: String,
    preferredTime: String,
    teachingTimeZone: String,

    videoUrl: String,
    profileImageName: String,
    cvFileName: String,
  },
  {
    timestamps: true,
  }
);

const TutorApplication: Model<ITutorApplication> =
  mongoose.models.TutorApplication ||
  mongoose.model<ITutorApplication>("TutorApplication", tutorSchema);

export default TutorApplication;