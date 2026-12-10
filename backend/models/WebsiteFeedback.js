const mongoose = require("mongoose");

const websiteFeedbackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254
    },
    category: {
      type: String,
      enum: ["General", "Suggestion", "Bug report"],
      required: true
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("WebsiteFeedback", websiteFeedbackSchema);
