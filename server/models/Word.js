const mongoose = require("mongoose");

const wordSchema = new mongoose.Schema(
  {
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      required: true
    },
    word: {
      type: String,
      required: true
    },
    translation: {
      type: String,
      required: true
    },
    transcription: {
      type: String,
      default: ""
    },
    example: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Word", wordSchema);
