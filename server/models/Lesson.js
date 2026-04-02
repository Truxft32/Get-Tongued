const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    content: {
      type: String,
      required: true
    },
    language: {
      type: String,
      required: true,
      enum: ["English", "German", "Spanish"]
    },
    level: {
      type: String,
      required: true,
      enum: ["A1", "A2", "B1", "B2", "C1"]
    },
    category: {
      type: String,
      default: "basic"
    },
    order: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);
