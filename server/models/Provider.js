const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    category: {
      type: String,
      required: true
    },

    experience: {
      type: Number,
      default: 0
    },

    hourlyRate: {
      type: Number,
      required: true
    },

    about: {
      type: String
    },

    city: {
      type: String,
      required: true
    },

    address: {
      type: String
    },

    skills: [
      {
        type: String
      }
    ],

    availability: [
      {
        day: String,
        startTime: String,
        endTime: String
      }
    ],

    portfolio: [
      {
        type: String
      }
    ],

    rating: {
      type: Number,
      default: 0
    },

    totalReviews: {
      type: Number,
      default: 0
    },
    isApproved: {
      type: Boolean,
      default: false
    },

    isBlocked: {
      type: Boolean,
      default: false
    },
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Provider", providerSchema);