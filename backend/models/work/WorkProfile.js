// TM_WORK_PROFILE_MODEL_V1
import mongoose from "mongoose";

const { Schema } = mongoose;

const workItemSchema = new Schema(
  {
    role: { type: String, trim: true, maxlength: 160, default: "" },
    company: { type: String, trim: true, maxlength: 160, default: "" },
    period: { type: String, trim: true, maxlength: 80, default: "" },
    description: { type: String, trim: true, maxlength: 1200, default: "" },
  },
  { _id: false },
);

const educationItemSchema = new Schema(
  {
    school: { type: String, trim: true, maxlength: 180, default: "" },
    field: { type: String, trim: true, maxlength: 180, default: "" },
    period: { type: String, trim: true, maxlength: 80, default: "" },
  },
  { _id: false },
);

const workProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    email: { type: String, trim: true, lowercase: true, index: true, default: "" },

    displayName: { type: String, trim: true, maxlength: 160, default: "" },
    handle: { type: String, trim: true, lowercase: true, maxlength: 80, default: "" },

    headline: { type: String, trim: true, maxlength: 180, default: "" },
    bio: { type: String, trim: true, maxlength: 1200, default: "" },
    location: { type: String, trim: true, maxlength: 140, default: "" },
    availability: {
      type: String,
      uppercase: true,
      enum: ["OPEN", "FREELANCE", "HIRES", "BUSY", "HIDDEN"],
      default: "OPEN",
      index: true,
    },

    avatarUrl: { type: String, trim: true, maxlength: 800, default: "" },
    coverUrl: { type: String, trim: true, maxlength: 800, default: "" },

    website: { type: String, trim: true, maxlength: 400, default: "" },
    emailPublic: { type: String, trim: true, maxlength: 160, default: "" },
    phonePublic: { type: String, trim: true, maxlength: 80, default: "" },
    links: { type: [String], default: [] },

    visibility: {
      type: String,
      uppercase: true,
      enum: ["PUBLIC", "CONTACTS", "PRIVATE"],
      default: "PUBLIC",
      index: true,
    },

    jobs: { type: [workItemSchema], default: [] },
    education: { type: [educationItemSchema], default: [] },

    meta: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);

workProfileSchema.index({ visibility: 1, availability: 1, updatedAt: -1 });
workProfileSchema.index({ headline: "text", bio: "text", displayName: "text", location: "text" });

export default mongoose.models.WorkProfile || mongoose.model("WorkProfile", workProfileSchema);
