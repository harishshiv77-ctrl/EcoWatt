const mongoose = require("mongoose");

const applianceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    power: {
      type: Number,
      required: true,
    },

    hoursPerDay: {
      type: Number,
      required: true,
    },

    daysPerMonth: {
      type: Number,
      default: 30,
    },

    status: {
      type: String,
      enum: ["ON", "OFF"],
      default: "OFF",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Appliance", applianceSchema);