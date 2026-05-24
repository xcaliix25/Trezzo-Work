import mongoose from "mongoose";

const PersonalDocumentSchema = new mongoose.Schema(
  {
    ownerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: [
        "motivation_letter",
        "cover_letter",
        "cv",
        "personal_note",
        "work_document",
        "other",
      ],
      default: "work_document",
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },

    templateId: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },

    format: {
      type: String,
      enum: ["text", "html", "json"],
      default: "json",
    },

    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    plainText: {
      type: String,
      default: "",
      maxlength: 50000,
    },

    // TM_WORK_APPLICATION_FIELDS_V1
    direction: {
      type: String,
      enum: ["personal", "candidate_to_employer", "employer_to_candidate"],
      default: "personal",
      index: true,
    },

    status: {
      type: String,
      enum: ["draft", "sent", "received", "read", "viewed", "replied", "accepted", "rejected", "archived"],
      default: "draft",
      index: true,
    },

    jobListingId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
      index: true,
    },

    candidateUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    employerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    candidateEmail: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 180,
      default: "",
    },

    employerEmail: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 180,
      default: "",
    },

    jobTitle: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    company: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    message: {
      type: String,
      maxlength: 50000,
      default: "",
    },

      // TM_WORK_APPLICATION_RESPONSE_FIELDS_V1
      employerResponseMessage: {
        type: String,
        maxlength: 50000,
        default: "",
      },

      employerRespondedAt: {
        type: Date,
        default: null,
        index: true,
      },

    attachments: {
      type: [
        {
          kind: { type: String, default: "file" },
          originalName: { type: String, default: "" },
          filename: { type: String, default: "" },
          path: { type: String, default: "" },
          url: { type: String, default: "" },
          mimeType: { type: String, default: "" },
          sizeBytes: { type: Number, default: 0 },
        },
      ],
      default: [],
    },

    visibility: {
      type: String,
      enum: ["private"],
      default: "private",
      index: true,
    },

    archivedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "personal_documents",
  },
);

PersonalDocumentSchema.index({ ownerUserId: 1, createdAt: -1 });
PersonalDocumentSchema.index({ ownerUserId: 1, type: 1, createdAt: -1 });
PersonalDocumentSchema.index({ ownerUserId: 1, jobListingId: 1, createdAt: -1 });
PersonalDocumentSchema.index({ jobListingId: 1, direction: 1, createdAt: -1 });
PersonalDocumentSchema.index({ employerUserId: 1, status: 1, createdAt: -1 });
PersonalDocumentSchema.index({ candidateUserId: 1, status: 1, createdAt: -1 });

const PersonalDocument =
  mongoose.models.PersonalDocument ||
  mongoose.model("PersonalDocument", PersonalDocumentSchema);

export default PersonalDocument;
export { PersonalDocument };
