// TM_WORK_NOTIFICATION_MODEL_V1
import mongoose from "mongoose";

const { Schema } = mongoose;

const WorkNotificationSchema = new Schema(
  {
    ownerUserId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    ownerEmail: { type: String, trim: true, lowercase: true, index: true, default: "" },

    scope: { type: String, default: "work", index: true },
    type: {
      type: String,
      enum: [
        "work_welcome",
        "work_job_published",
        "work_new_job_available",
        "work_job_application",
        "work_application_response",
        "work_message",
        "work_system",
      ],
      required: true,
      index: true,
    },

    title: { type: String, trim: true, maxlength: 220, default: "" },
    message: { type: String, trim: true, maxlength: 2000, default: "" },

    entityType: { type: String, trim: true, maxlength: 80, default: "" },
    entityId: { type: String, trim: true, maxlength: 140, default: "" },
    href: { type: String, trim: true, maxlength: 800, default: "" },

    actorUserId: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
    readAt: { type: Date, default: null, index: true },

    meta: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);

WorkNotificationSchema.index({ ownerUserId: 1, readAt: 1, createdAt: -1 });
WorkNotificationSchema.index({ ownerEmail: 1, createdAt: -1 });
WorkNotificationSchema.index({ type: 1, createdAt: -1 });

export default mongoose.models.WorkNotification ||
  mongoose.model("WorkNotification", WorkNotificationSchema);
