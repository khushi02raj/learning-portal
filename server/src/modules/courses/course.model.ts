import mongoose from "mongoose";
import { COURSE_STATUS } from "./course.constants.js";

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, trim: true },
    category: { type: String, trim: true },
    thumbnail: {
      key: { type: String },
      url: { type: String },
    },
    pricing: {
      // In paise: 199900 is ₹1,999.
      amount: { type: Number, default: 0, min: 0 },
      currency: { type: String, enum: ["INR"], default: "INR" },
    },
    status: {
      type: String,
      enum: Object.values(COURSE_STATUS),
      default: COURSE_STATUS.DRAFT,
    },
    publishedAt: { type: Date },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export default mongoose.model("Course", courseSchema);
