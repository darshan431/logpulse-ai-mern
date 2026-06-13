import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    severity: {
      type: String,
      enum: ["low", "medium", "critical"],
      default: "low"
    },
    summary: {
      type: String,
      required: true
    },
    recommendation: {
      type: String,
      required: true
    },
    services: [String],
    status: {
      type: String,
      enum: ["active", "recovering", "resolved"],
      default: "active"
    }
  },
  { timestamps: true }
);

incidentSchema.index({ createdAt: -1 });

export const Incident = mongoose.model("Incident", incidentSchema);
