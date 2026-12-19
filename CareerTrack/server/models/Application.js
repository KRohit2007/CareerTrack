import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    company: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 100 },
    location: { type: String, trim: true, maxlength: 100, default: "" },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },
    appliedDate: {
      type: Date,
      required: [true, "Applied date is required."],
      default: Date.now,
      validate: {
        validator(value) {
          if (!(value instanceof Date) || Number.isNaN(value.getTime())) return false;
          return value.toISOString().slice(0, 10) <= new Date().toISOString().slice(0, 10);
        },
        message: "Applied date cannot be a future date."
      }
    },
    jobUrl: { type: String, trim: true, default: "" },
    notes: { type: String, trim: true, maxlength: 1000, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
