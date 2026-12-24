const mongoose = require("mongoose");

const dealStages = ["New", "Contacted", "Qualified", "Proposal", "Negotiation", "Won", "Lost"];

const dealSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    stage: { type: String, enum: dealStages, default: "New" },
    expectedRevenue: { type: Number, min: 0, default: 0 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Deal", dealSchema);
