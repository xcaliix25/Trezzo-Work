import mongoose from "mongoose";

const WorkAssetListingSchema = new mongoose.Schema(
  {
    ownerUserId: {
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

    assetType: {
      type: String,
      enum: [
        "website",
        "eshop",
        "landing_page",
        "funnel",
        "saas",
        "automation",
        "template",
        "other",
      ],
      default: "website",
      index: true,
    },

    projectStatus: {
      type: String,
      enum: ["ready", "active", "in_progress", "needs_finish", "other"],
      default: "ready",
      index: true,
    },

    priceText: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },

    priceAmount: {
      type: Number,
      default: null,
      index: true,
    },

    currency: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 12,
      default: "CZK",
    },

    stack: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    previewUrl: {
      type: String,
      trim: true,
      maxlength: 800,
      default: "",
    },

    includes: {
      type: String,
      default: "",
      maxlength: 12000,
    },

    transferMethod: {
      type: String,
      enum: ["messenger_agreement", "github", "hosting", "domain", "manual", "other"],
      default: "messenger_agreement",
      index: true,
    },

    coverUrl: {
      type: String,
      trim: true,
      maxlength: 800,
      default: "",
    },

    gallery: {
      type: [
        {
          url: { type: String, default: "" },
          alt: { type: String, default: "" },
        },
      ],
      default: [],
    },

    status: {
      type: String,
      enum: ["draft", "active", "reserved", "sold", "archived"],
      default: "active",
      index: true,
    },

    contactMode: {
      type: String,
      enum: ["trezzo_messenger"],
      default: "trezzo_messenger",
    },

    viewsCount: {
      type: Number,
      default: 0,
    },

    contactsCount: {
      type: Number,
      default: 0,
    },

    soldAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "work_asset_listings",
  },
);

WorkAssetListingSchema.index({ status: 1, createdAt: -1 });
WorkAssetListingSchema.index({ ownerUserId: 1, createdAt: -1 });
WorkAssetListingSchema.index({ assetType: 1, status: 1, createdAt: -1 });
WorkAssetListingSchema.index({ projectStatus: 1, status: 1, createdAt: -1 });
WorkAssetListingSchema.index({ title: "text", description: "text", stack: "text" });

const WorkAssetListing =
  mongoose.models.WorkAssetListing ||
  mongoose.model("WorkAssetListing", WorkAssetListingSchema);

export default WorkAssetListing;
export { WorkAssetListing };
