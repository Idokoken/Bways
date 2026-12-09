const mongoose = require("mongoose");

const { Schema } = mongoose;

const newsletterModel = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    isSubscribed: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Newsletter", newsletterModel);
