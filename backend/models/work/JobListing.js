import mongoose from "mongoose";

const JobListingSchema = new mongoose.Schema(
  {
    // firma (creator)
    employerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },

    description: {
      type: String,
      default: "",
      maxlength: 20000,
    },

    company: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    logoUrl: {
      type: String,
      trim: true,
      maxlength: 600,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    salaryFrom: {
      type: Number,
      default: null,
    },

    salaryTo: {
      type: Number,
      default: null,
    },

    currency: {
      type: String,
      default: "CZK",
    },

    jobType: {
      type: String,
      enum: ["fulltime", "parttime", "contract", "remote", "other"],
      default: "fulltime",
      index: true,
    },

    status: {
      type: String,
      enum: ["draft", "active", "closed"],
      default: "draft",
      index: true,
    },

    applicantsCount: {
      type: Number,
      default: 0,
    },

    expiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "job_listings",
  }
);

// indexy pro škálování
JobListingSchema.index({ status: 1, createdAt: -1 });
JobListingSchema.index({ employerUserId: 1, createdAt: -1 });

const JobListing =
  mongoose.models.JobListing ||
  mongoose.model("JobListing", JobListingSchema);

export default JobListing;
export { JobListing };
