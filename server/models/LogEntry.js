import mongoose from "mongoose";

const logEntrySchema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ["INFO", "WARN", "ERROR"],
      required: true
    },
    service: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    anomalyScore: {
      type: Number,
      default: 0.1
    }
  },
  { timestamps: true }
);

logEntrySchema.index({ createdAt: -1 });
logEntrySchema.index({ service: 1, createdAt: -1 });

export const LogEntry = mongoose.model("LogEntry", logEntrySchema);
